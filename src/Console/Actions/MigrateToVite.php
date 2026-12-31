<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Str;

use function Laravel\Prompts\confirm;
use function Orchestra\Sidekick\Filesystem\join_paths;
use function Orchestra\Testbench\package_path;

class MigrateToVite extends Action
{
    /**
     * The NPM packages installed by Nova Devtool's `mix` package, or only used by Laravel Mix.
     *
     * @var array<int, string>
     */
    protected static array $laravelMixPackages = [
        '@laravel-nova/mix',
        '@vue/compiler-sfc',
        'laravel-mix',
        'laravel-nova-devtool',
        'vue-loader',
        'webpack',
        'webpack-cli',
    ];

    /**
     * The Laravel Mix API methods that compile a JavaScript entrypoint.
     *
     * @var array<int, string>
     */
    protected static array $laravelMixScriptMethods = ['js', 'ts', 'vue', 'react', 'preact'];

    /**
     * The Laravel Mix API methods that compile a stylesheet.
     *
     * @var array<int, string>
     */
    protected static array $laravelMixStyleMethods = ['css', 'postCss', 'sass', 'less', 'stylus'];

    /**
     * The Laravel Mix API methods with no equivalent once migrated.
     *
     * @var array<int, string>
     */
    protected static array $laravelMixUnsupportedMethods = [
        'autoload', 'babelConfig', 'browserSync', 'copy', 'copyDirectory', 'combine', 'extract',
        'minify', 'options', 'override', 'scripts', 'styles', 'webpackConfig',
    ];

    /**
     * Migrate the component from Laravel Mix to Vite.
     */
    public function handle(): int
    {
        $mixConfig = package_path('webpack.mix.js');

        if (! $this->filesystem->isFile($mixConfig)) {
            $this->components->error('Unable to find `webpack.mix.js`: the component is not compiled using Laravel Mix.');

            return self::FAILURE;
        }

        if (! is_null($viteConfig = static::existingViteConfig($this->filesystem))) {
            $this->components->error(sprintf('The component is already compiled using Vite (`%s`).', $viteConfig));

            return self::FAILURE;
        }

        $config = $this->filesystem->get($mixConfig);

        $scripts = $this->laravelMixAssets($config, static::$laravelMixScriptMethods);
        $styles = $this->laravelMixAssets($config, static::$laravelMixStyleMethods);
        $publicPath = preg_match('/\.setPublicPath\(\s*[\'"]([^\'"]+)[\'"]\s*\)/', $config, $matches) === 1
            ? trim($matches[1], './')
            : 'dist';

        $blockers = [];

        if (count($scripts) !== 1) {
            $blockers[] = sprintf(
                '`webpack.mix.js` compiles %d JavaScript entrypoints, Nova Devtool\'s Vite plugin supports exactly one.',
                count($scripts),
            );
        }

        if ($publicPath !== 'dist') {
            $blockers[] = sprintf('`webpack.mix.js` compiles to `%s`, only `dist` is supported.', $publicPath);
        }

        foreach ($this->filesMatching('resources', '/\brequire\s*\(/', ['js', 'ts', 'vue']) as $file) {
            $blockers[] = sprintf('`%s` uses `require()`, which Vite doesn\'t support: replace it with `import`.', $file);
        }

        foreach ($this->filesMatching('resources', '/process\.env\.MIX_/', ['js', 'ts', 'vue']) as $file) {
            $blockers[] = sprintf('`%s` uses `process.env.MIX_*` variables: replace them with `import.meta.env.VITE_*`.', $file);
        }

        foreach ($this->filesMatching('resources', '/[\'"](?:@laravel-nova\/mix|laravel-nova-devtool)\/vuex[\'"]/', ['js', 'ts', 'vue']) as $file) {
            $blockers[] = sprintf('`%s` imports `@laravel-nova/mix/vuex`, which is only available using Laravel Mix: use Nova\'s Pinia stores instead, such as `Nova.useFilterStore()`.', $file);
        }

        foreach ($this->filesMatching('src', '/Nova::mix\([^;]*,[^;]*,[^;]*\)\s*;/', ['php']) as $file) {
            $blockers[] = sprintf('`%s` registers specific assets using `Nova::mix()`, which `Nova::vite()` doesn\'t support.', $file);
        }

        if ($blockers !== []) {
            $this->components->error('The component can\'t be migrated to Vite automatically:');
            $this->components->bulletList($blockers);

            return self::FAILURE;
        }

        $warnings = [];

        foreach (static::$laravelMixUnsupportedMethods as $method) {
            if (preg_match('/\.'.$method.'\s*\(/', $config) === 1) {
                $warnings[] = sprintf('`webpack.mix.js` uses `mix.%s()`, which isn\'t migrated: configure the equivalent in `vite.config.mjs`.', $method);
            }
        }

        if (preg_match('/\.postCss\([^)]*\[/s', $config) === 1) {
            $warnings[] = '`webpack.mix.js` passes PostCSS plugins to `mix.postCss()`: move them to `postcss.config.js`.';
        }

        if (! confirm(
            label: 'Migrate the component from Laravel Mix to Vite? This replaces `webpack.mix.js` with `vite.config.mjs`.',
            default: true,
        )) {
            return self::FAILURE;
        }

        $script = $scripts[0];

        $this->writeViteConfig($script);
        $this->importStylesFromEntrypoint($script, $styles);
        $this->updatePackageJsonForVite();
        $registered = $this->registerAssetsUsingVite();
        $this->ignoreViteHotFile();

        $this->filesystem->delete([$mixConfig, package_path(join_paths('dist', 'mix-manifest.json'))]);

        $packageManager = $this->packageManager();

        (new InstallNovaDevtoolPackage($this->command, $this->filesystem, $this->manifest))->install('vite', $packageManager);

        if ($registered === []) {
            $warnings[] = 'Unable to find `Nova::mix()` in `src`: register the assets using `Nova::vite(\'my-component\', __DIR__.\'/../dist\')`.';
        }

        $warnings[] = '`Nova::vite()` requires a Laravel Nova release supporting Vite: update the `laravel/nova` requirement in `composer.json`.';

        $this->components->info(sprintf(
            'The component is now compiled using Vite. Run `%s` to compile its assets.',
            $packageManager->runScript('build'),
        ));
        $this->components->warn('Please review the following:');
        $this->components->bulletList($warnings);

        return self::SUCCESS;
    }

    /**
     * Get the component's Vite configuration file, if any.
     */
    public static function existingViteConfig(Filesystem $filesystem): ?string
    {
        foreach (['vite.config.js', 'vite.config.mjs', 'vite.config.ts', 'vite.config.mts'] as $config) {
            if ($filesystem->isFile(package_path($config))) {
                return $config;
            }
        }

        return null;
    }

    /**
     * Get the source files compiled by the given Laravel Mix API methods.
     *
     * @param  array<int, string>  $methods
     * @return array<int, string>
     */
    protected function laravelMixAssets(string $config, array $methods): array
    {
        preg_match_all(
            sprintf('/\.(?:%s)\(\s*[\'"]([^\'"]+)[\'"]/', implode('|', $methods)),
            $config,
            $matches,
        );

        return array_values(array_unique(array_map(
            static fn (string $file) => ltrim($file, './'),
            $matches[1],
        )));
    }

    /**
     * Get the component's files, relative to the component, whose content matches the given pattern.
     *
     * @param  array<int, string>  $extensions
     * @return array<int, string>
     */
    protected function filesMatching(string $directory, string $pattern, array $extensions): array
    {
        if (! $this->filesystem->isDirectory($path = package_path($directory))) {
            return [];
        }

        $files = [];

        foreach ($this->filesystem->allFiles($path) as $file) {
            if (in_array($file->getExtension(), $extensions) && preg_match($pattern, $file->getContents()) === 1) {
                $files[] = join_paths($directory, str_replace(DIRECTORY_SEPARATOR, '/', $file->getRelativePathname()));
            }
        }

        sort($files);

        return $files;
    }

    /**
     * Write `vite.config.mjs`.
     */
    protected function writeViteConfig(string $script): void
    {
        $this->filesystem->put(
            package_path('vite.config.mjs'),
            str_replace('{{ input }}', $script, $this->filesystem->get(join_paths(__DIR__, '..', 'stubs', 'vite.config.mjs')))
        );
    }

    /**
     * Import the stylesheets from the JavaScript entrypoint, as Vite expects.
     *
     * @param  array<int, string>  $styles
     */
    protected function importStylesFromEntrypoint(string $script, array $styles): void
    {
        $entry = package_path($script);
        $content = $this->filesystem->get($entry);

        $imports = [];

        foreach ($styles as $style) {
            $from = explode('/', dirname($script));
            $to = explode('/', $style);

            while ($from !== [] && $to !== [] && $from[0] === $to[0]) {
                array_shift($from);
                array_shift($to);
            }

            $import = str_repeat('../', count($from)).implode('/', $to);
            $import = Str::startsWith($import, '../') ? $import : './'.$import;

            if (! Str::contains($content, ["'{$import}'", "\"{$import}\""])) {
                $imports[] = "import '{$import}'\n";
            }
        }

        if ($imports !== []) {
            $this->filesystem->put($entry, implode('', $imports).$content);
        }
    }

    /**
     * Update the scripts and dependencies in `package.json`.
     */
    protected function updatePackageJsonForVite(): void
    {
        $path = package_path('package.json');

        if (! $this->filesystem->isFile($path)) {
            return;
        }

        $package = json_decode($this->filesystem->get($path), true);

        $scripts = array_filter(
            $package['scripts'] ?? [],
            static fn ($command) => ! preg_match('/\bmix\b|\b(npm|pnpm|yarn|bun)( run)? (development|production)\b/', $command),
        );

        $package['scripts'] = array_merge($scripts, [
            'dev' => 'vite',
            'build' => 'vite build',
            'prod' => 'vite build',
            'production' => 'vite build',
        ]);

        foreach (['dependencies', 'devDependencies'] as $type) {
            if (isset($package[$type])) {
                $package[$type] = array_diff_key($package[$type], array_flip(static::$laravelMixPackages));
            }
        }

        $this->filesystem->put($path, json_encode($package, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES).PHP_EOL);
    }

    /**
     * Replace `Nova::mix()` with `Nova::vite()`.
     *
     * @return array<int, string>
     */
    protected function registerAssetsUsingVite(): array
    {
        $files = [];

        foreach ($this->filesMatching('src', '/Nova::mix\(/', ['php']) as $file) {
            $path = package_path($file);

            $content = preg_replace_callback(
                '/Nova::mix\(\s*([\'"][^\'"]+[\'"])\s*,\s*__DIR__\s*\.\s*([\'"])([^\'"]*?)(?:\/?mix-manifest\.json|\/)?\2\s*\)/',
                static fn ($matches) => sprintf('Nova::vite(%s, __DIR__.%s%s%s)', $matches[1], $matches[2], $matches[3], $matches[2]),
                $this->filesystem->get($path),
                count: $count,
            );

            if ($count > 0) {
                $this->filesystem->put($path, $content);
                $files[] = $file;
            }

            if (str_contains($content, 'Nova::mix(')) {
                $this->components->warn(sprintf('`%s` still calls `Nova::mix()`: replace it with `Nova::vite()`.', $file));
            }
        }

        return $files;
    }

    /**
     * Ignore the Vite dev server's `hot` file.
     */
    protected function ignoreViteHotFile(): void
    {
        $path = package_path('.gitignore');
        $content = $this->filesystem->isFile($path) ? $this->filesystem->get($path) : '';

        if (! Str::contains($content, '/dist/hot')) {
            $this->filesystem->put($path, rtrim($content, "\n").($content === '' ? '' : "\n")."/dist/hot\n");
        }
    }
}
