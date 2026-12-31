<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Illuminate\Console\OutputStyle;
use Illuminate\Console\View\Components\Factory;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Str;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\Actions\InstallNovaDevtoolPackage;
use Laravel\Nova\DevTool\Console\NodeRuntime;
use Orchestra\Sidekick\Console\Concerns\ConfiguresPrompts;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

use function Laravel\Prompts\text;
use function Orchestra\Sidekick\Filesystem\join_paths;

abstract class GeneratorCommand extends Command
{
    use ConfiguresPrompts;

    /**
     * The Composer package name format, see https://getcomposer.org/doc/04-schema.md#name.
     */
    public const PACKAGE_NAME_PATTERN = '/^[a-z0-9]([_.-]?[a-z0-9]+)*\/[a-z0-9](([_.]|-{1,2})?[a-z0-9]+)*$/';

    /**
     * The PHP namespace format.
     */
    public const NAMESPACE_PATTERN = '/^[A-Za-z_][A-Za-z0-9_]*(\\\\[A-Za-z_][A-Za-z0-9_]*)*$/';

    /**
     * The reserved names, besides keywords, that cannot be used as class names.
     *
     * @var array<int, string>
     */
    public const RESERVED_CLASS_NAMES = [
        'bool', 'false', 'float', 'int', 'iterable', 'mixed', 'never', 'null', 'object', 'parent', 'self', 'string', 'true', 'void',
    ];

    /**
     * The themes of Nova that a component may be for, with the extension of their JavaScript entrypoint.
     *
     * @var array<string, string>
     */
    public const THEMES = [
        'vue' => 'js',
        'react' => 'jsx',
    ];

    /**
     * The NPM packages that only the components for Vue are compiled with.
     *
     * @var array<int, string>
     */
    public const VUE_PACKAGES = ['@vitejs/plugin-vue', '@vue/compiler-sfc', 'vue'];

    /**
     * The filesystem instance.
     */
    protected Filesystem $filesystem;

    /**
     * Construct a new generator command.
     */
    public function __construct(?Filesystem $filesystem = null)
    {
        $this->filesystem = $filesystem ?? new Filesystem;

        parent::__construct();
    }

    /**
     * The component's type, as displayed to the user (e.g. "resource tool").
     */
    abstract protected function type(): string;

    /**
     * The directory, in `stubs/components`, holding the component's stubs.
     */
    abstract protected function stubDirectory(): string;

    /**
     * The base name of the component's JavaScript and CSS entrypoints, in the directory of each theme and `resources/css`.
     */
    abstract protected function entrypoint(): string;

    /**
     * The class name of the component's service provider.
     */
    abstract protected function serviceProvider(): string;

    /**
     * The generated files to rename, relative to the component, after `.stub` is removed.
     *
     * @return array<string, string>
     */
    protected function renames(): array
    {
        return [];
    }

    /**
     * The NPM packages the component's own code depends on, installed along with Nova Devtool's package.
     *
     * @return array<string, string>
     */
    protected function devDependencies(Component $component): array
    {
        return [];
    }

    /**
     * The `laravel/nova` version constraint the component is developed against.
     */
    protected function novaVersionConstraint(): string
    {
        return '^6.0';
    }

    /**
     * Determine whether the component may be compiled using Laravel Mix.
     */
    protected function supportsLaravelMix(): bool
    {
        return true;
    }

    /**
     * Configure the command.
     */
    #[\Override]
    protected function configure(): void
    {
        $this
            ->addArgument('name', InputArgument::REQUIRED, sprintf('The %s\'s Composer package name (e.g. acme/price-tracker)', $this->type()))
            ->addOption('path', null, InputOption::VALUE_REQUIRED, sprintf('The directory to create the %s in, defaults to its name in the current directory', $this->type()))
            ->addOption('namespace', null, InputOption::VALUE_REQUIRED, sprintf('The %s\'s PHP namespace, defaults to its vendor and name (e.g. Acme\\PriceTracker)', $this->type()))
            ->addOption('theme', null, InputOption::VALUE_REQUIRED | InputOption::VALUE_IS_ARRAY, 'The Nova theme to create the component for: vue or react, defaults to both')
            ->addOption('force', 'f', InputOption::VALUE_NONE, 'Create the component even if the directory is not empty');

        // A component compiled using Vite only has no choice of bundler to make.
        if ($this->supportsLaravelMix()) {
            $this
                ->addOption('vite', null, InputOption::VALUE_NONE, 'Compile the assets using Vite (default)')
                ->addOption('mix', null, InputOption::VALUE_NONE, 'Compile the assets using Laravel Mix');
        }
    }

    /**
     * Prompt for the missing input.
     */
    #[\Override]
    protected function interact(InputInterface $input, OutputInterface $output): void
    {
        $this->configurePrompts($input, $output);

        if (blank($input->getArgument('name'))) {
            $input->setArgument('name', text(
                label: sprintf('What is the %s\'s Composer package name?', $this->type()),
                placeholder: 'E.g. acme/price-tracker',
                required: true,
                validate: fn (string $value) => $this->validatePackageName($value),
            ));
        }

        if (blank($input->getOption('path'))) {
            $input->setOption('path', text(
                label: sprintf('Where should the %s be created?', $this->type()),
                default: './'.Str::after($input->getArgument('name'), '/'),
                required: true,
            ));
        }
    }

    /**
     * Execute the command.
     */
    #[\Override]
    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $components = new Factory(new OutputStyle($input, $output));

        try {
            $component = $this->resolveComponent($input);
        } catch (InvalidArgumentException $e) {
            $components->error($e->getMessage());

            return self::FAILURE;
        }

        if (! is_null($error = NodeRuntime::validate())) {
            $components->error($error);

            return self::FAILURE;
        }

        if (! $input->getOption('force') && $this->filesystem->isDirectory($component->path) && ! $this->filesystem->isEmptyDirectory($component->path, ignoreDotFiles: false)) {
            $components->error(sprintf('The [%s] directory is not empty, use the `--force` option to create the %s anyway.', $component->path, $this->type()));

            return self::FAILURE;
        }

        $this->generate($component);

        $components->info(sprintf('%s [%s] created successfully in [%s].', Str::ucfirst($this->type()), $component->package, $component->path));

        $output->writeln('  <fg=gray>Next steps:</>');
        $output->writeln('');

        foreach ($this->nextSteps($component) as $step) {
            $output->writeln("    <options=bold>{$step}</>");
        }

        $output->writeln('');

        return self::SUCCESS;
    }

    /**
     * Resolve the component to generate from the input.
     *
     * @throws InvalidArgumentException
     */
    protected function resolveComponent(InputInterface $input): Component
    {
        $package = trim((string) $input->getArgument('name'));

        if (! is_null($error = $this->validatePackageName($package))) {
            throw new InvalidArgumentException($error);
        }

        [$vendor, $name] = explode('/', $package);

        $class = Str::studly(str_replace('.', '-', $name));

        if (! is_null($error = $this->validateClassName($class, $package))) {
            throw new InvalidArgumentException($error);
        }

        $namespace = trim((string) ($input->getOption('namespace') ?? Str::studly(str_replace('.', '-', $vendor)).'\\'.$class), '\\');

        if (preg_match(self::NAMESPACE_PATTERN, $namespace) !== 1) {
            throw new InvalidArgumentException(sprintf('The [%s] namespace is not a valid PHP namespace.', $namespace));
        }

        $mix = $input->hasOption('mix') && $input->getOption('mix');

        if ($mix && $input->getOption('vite')) {
            throw new InvalidArgumentException('The `--vite` and `--mix` options cannot be used together.');
        }

        $themes = $this->resolveThemes($input->getOption('theme'), $mix);

        if ($mix && $themes !== ['vue']) {
            throw new InvalidArgumentException('Components for React are only compiled using Vite, remove the `--mix` option.');
        }

        return new Component(
            package: $package,
            name: $name,
            class: $class,
            title: Str::title(str_replace(['-', '_', '.'], ' ', $name)),
            namespace: $namespace,
            path: $this->resolvePath($input->getOption('path') ?? $name),
            bundler: $mix ? 'mix' : 'vite',
            themes: $themes,
        );
    }

    /**
     * Resolve the themes to create the component for, always in the same order.
     *
     * It's for both by default, except using Laravel Mix, which only compiles components for Vue.
     *
     * @param  array<int, string>  $themes
     * @return non-empty-array<int, 'vue'|'react'>
     *
     * @throws InvalidArgumentException
     */
    protected function resolveThemes(array $themes, bool $mix): array
    {
        if ($themes === []) {
            return $mix ? ['vue'] : ['vue', 'react'];
        }

        foreach ($themes as $theme) {
            if (! array_key_exists($theme, self::THEMES)) {
                throw new InvalidArgumentException(sprintf('The theme must be `vue` or `react`, [%s] given.', $theme));
            }
        }

        /** @var non-empty-array<int, 'vue'|'react'> */
        return array_values(array_intersect(array_keys(self::THEMES), $themes));
    }

    /**
     * Validate the given Composer package name.
     */
    protected function validatePackageName(string $package): ?string
    {
        return preg_match(self::PACKAGE_NAME_PATTERN, $package) === 1
            ? null
            : sprintf('The name must be a lowercase Composer package name in `vendor/name` format (e.g. acme/price-tracker), [%s] given.', $package);
    }

    /**
     * Validate the class name derived from the given Composer package name.
     */
    protected function validateClassName(string $class, string $package): ?string
    {
        $tokens = token_get_all('<?php '.$class);

        if (count($tokens) !== 2
            || ! is_array($tokens[1])
            || $tokens[1][0] !== T_STRING
            || in_array(strtolower($class), self::RESERVED_CLASS_NAMES, true)) {
            return sprintf('The [%s] package name gives the [%s] class name, which PHP doesn\'t allow: choose another name.', $package, $class);
        }

        if (strcasecmp($class, $this->serviceProvider()) === 0) {
            return sprintf('The [%s] package name gives the [%s] class name, which is the %s\'s service provider: choose another name.', $package, $class, $this->type());
        }

        return null;
    }

    /**
     * Resolve the given path to an absolute path.
     */
    protected function resolvePath(string $path): string
    {
        if ($path === '~' || str_starts_with($path, '~/')) {
            $path = (getenv('HOME') ?: '~').substr($path, 1);
        }

        if (! $this->isAbsolutePath($path)) {
            $path = join_paths((string) getcwd(), $path);
        }

        $segments = [];

        foreach (preg_split('#[/\\\\]+#', $path) ?: [] as $index => $segment) {
            match (true) {
                $segment === '..' => array_pop($segments),
                $segment === '.' || ($segment === '' && $index > 0) => null,
                default => $segments[] = $segment,
            };
        }

        return implode(DIRECTORY_SEPARATOR, $segments) ?: DIRECTORY_SEPARATOR;
    }

    /**
     * Determine whether the given path is absolute.
     */
    protected function isAbsolutePath(string $path): bool
    {
        return str_starts_with($path, '/')
            || str_starts_with($path, '\\')
            || preg_match('/^[A-Za-z]:[\\\\\/]/', $path) === 1;
    }

    /**
     * Generate the component's files.
     */
    protected function generate(Component $component): void
    {
        $replacements = $this->replacements($component);

        $stubs = [
            'composer.json.stub' => join_paths($this->stubPath(), 'composer.json.stub'),
            '.gitignore' => join_paths($this->stubPath(), 'gitignore.stub'),
            'postcss.config.js.stub' => join_paths($this->stubPath(), 'postcss.config.js.stub'),
        ];

        foreach ($this->filesystem->allFiles(join_paths($this->stubPath(), $this->stubDirectory()), true) as $file) {
            $relativePath = str_replace(DIRECTORY_SEPARATOR, '/', $file->getRelativePathname());

            if (preg_match('#^resources/(vue|react)/#', $relativePath, $matches) === 1 && ! $component->supports($matches[1])) {
                continue;
            }

            $stubs[$relativePath] = $file->getPathname();
        }

        foreach ($stubs as $relativePath => $stub) {
            $relativePath = Str::chopEnd($relativePath, '.stub');
            $relativePath = strtr($this->renames()[$relativePath] ?? $relativePath, $replacements);

            $content = $this->filesystem->get($stub);

            if (str_ends_with($relativePath, '.php')) {
                // The code registering the assets references imports, so they're aliased along with the stub's own code.
                $content = $this->resolveImportConflicts(
                    $this->replaceAssets($content, $component),
                    $component->class,
                );
            }

            $this->put($component, $relativePath, strtr($content, $replacements));
        }

        $this->put($component, 'package.json', json_encode([
            'private' => true,
            'scripts' => $component->bundler === 'vite' ? [
                'dev' => 'vite',
                'build' => 'vite build',
                'prod' => 'vite build',
                'production' => 'vite build',
            ] : [
                'dev' => 'npm run development',
                'development' => 'mix',
                'watch' => 'mix watch',
                'watch-poll' => 'mix watch -- --watch-options-poll=1000',
                'hot' => 'mix watch --hot',
                'prod' => 'npm run production',
                'production' => 'mix --production',
            ],
            'devDependencies' => $this->packageDevDependencies($component),
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES).PHP_EOL);

        if ($component->bundler === 'vite') {
            $this->put($component, 'vite.config.mjs', strtr(
                $this->filesystem->get(join_paths(__DIR__, '..', 'stubs', match ($component->themes) {
                    ['vue'] => 'vite.config.mjs',
                    ['react'] => 'vite.config.react.mjs',
                    default => 'vite.config.themes.mjs',
                })),
                [
                    '{{ input }}' => $this->themeEntrypoint('vue'),
                    '{{ vue }}' => $this->themeEntrypoint('vue'),
                    '{{ react }}' => $this->themeEntrypoint('react'),
                ],
            ));

            // Vite compiles the stylesheet imported by the JavaScript entrypoint.
            foreach ($component->themes as $theme) {
                $entrypoint = join_paths($component->path, ...explode('/', $this->themeEntrypoint($theme)));

                $this->filesystem->put($entrypoint, "import '../css/{$this->entrypoint()}.css'\n".$this->filesystem->get($entrypoint));
            }
        } else {
            $this->put($component, 'webpack.mix.js', strtr(
                $this->filesystem->get(join_paths($this->stubPath(), 'webpack.mix.js.stub')),
                $replacements,
            ));
        }
    }

    /**
     * Get the JavaScript entrypoint for the given theme, relative to the component.
     */
    protected function themeEntrypoint(string $theme): string
    {
        return "resources/{$theme}/{$this->entrypoint()}.".self::THEMES[$theme];
    }

    /**
     * Replace the `{{ assets }}` placeholder with the code registering the assets, indented as the placeholder is.
     */
    protected function replaceAssets(string $stub, Component $component): string
    {
        return (string) preg_replace_callback(
            '/^( *)\{\{ assets \}\}$/m',
            fn (array $matches) => $matches[1].implode("\n{$matches[1]}", $this->registersAssets($component)),
            $stub,
        );
    }

    /**
     * Get the lines of the statement registering the component's compiled assets.
     *
     * @return array<int, string>
     */
    protected function registersAssets(Component $component): array
    {
        if ($component->bundler === 'mix') {
            return ["Nova::mix('{$component->name}', __DIR__.'/../dist/mix-manifest.json');"];
        }

        if (count($component->themes) === 1) {
            // Assets that don't name a theme are for Vue.
            $theme = $component->supports('vue') ? '' : "->forTheme('{$component->themes[0]}')";

            return ["Nova::vite('{$component->name}', __DIR__.'/../dist'){$theme};"];
        }

        return [
            "Nova::vite('{$component->name}', [",
            ...array_map(
                static fn (string $theme) => "    '{$theme}' => __DIR__.'/../{$component->outputDirectory($theme)}',",
                $component->themes,
            ),
            ']);',
        ];
    }

    /**
     * Get the NPM packages the component is compiled with.
     *
     * Nova Devtool's package for the asset bundler is installed as `laravel-nova-devtool`, along with its required peer
     * dependencies: Yarn doesn't install peer dependencies, pnpm keeps them out of the component's reach, and NPM skips
     * them when `vendor/laravel/nova-devtool` is a symlink, while `vite.config.mjs` or `webpack.mix.js` imports them.
     *
     * @return array<string, string>
     */
    protected function packageDevDependencies(Component $component): array
    {
        $dependencies = [
            'laravel-nova-devtool' => "file:vendor/laravel/nova-devtool/{$component->bundler}",
            ...InstallNovaDevtoolPackage::requiredPeerDependenciesOf($component->bundler),
            ...$this->devDependencies($component),
        ];

        if (! $component->supports('vue')) {
            $dependencies = array_diff_key($dependencies, array_flip(self::VUE_PACKAGES));
        }

        ksort($dependencies);

        return $dependencies;
    }

    /**
     * Alias the imports of the given PHP stub whose name is already used, e.g. `Laravel\Nova\Card` in the `acme/card` card.
     *
     * The stub is resolved before its placeholders are replaced: a bare name then always refers to an import, while
     * the component's own class is still `{{ class }}`.
     */
    protected function resolveImportConflicts(string $stub, string $class): string
    {
        if (preg_match('/^(?:(?:abstract|final|readonly)\s+)*class\s+(\{\{ class \}\}|\w+)/m', $stub, $matches) !== 1) {
            return $stub;
        }

        $resolve = static fn (string $name) => str_replace('{{ class }}', $class, $name);

        preg_match_all('/^use ([^;]+);$/m', $stub, $imports);

        // The class declared by the file takes precedence, then the component's own classes, so other imports are aliased.
        [$component, $others] = collect($imports[1])->partition(
            static fn (string $import) => str_starts_with($import, '{{ namespace }}\\'),
        );

        $bound = [strtolower($resolve($matches[1])) => true];

        foreach ([...$component, ...$others] as $import) {
            $reference = Str::afterLast($import, '\\');
            $name = $resolve($reference);

            if (! isset($bound[strtolower($name)])) {
                $bound[strtolower($name)] = true;

                continue;
            }

            $alias = $this->importAlias($import, $name);

            for ($suffix = 2; isset($bound[strtolower($alias)]); $suffix++) {
                $alias = $this->importAlias($import, $name).$suffix;
            }

            $bound[strtolower($alias)] = true;

            $stub = $this->aliasImport($stub, $import, $reference, $alias);
        }

        return $stub;
    }

    /**
     * Get the alias of the given import.
     */
    protected function importAlias(string $import, string $name): string
    {
        $prefix = match (true) {
            str_starts_with($import, '{{ namespace }}\\') => null,
            str_starts_with($import, 'Laravel\\Nova\\') => 'Nova',
            str_contains($import, '\\') => Str::before($import, '\\'),
            default => 'Php',
        };

        return match (true) {
            is_null($prefix) => $name.Str::studly($this->type()),
            strcasecmp($prefix, $name) === 0 => 'Laravel'.$name,
            default => $prefix.$name,
        };
    }

    /**
     * Alias the given import, and its references, in the given PHP stub.
     */
    protected function aliasImport(string $stub, string $import, string $reference, string $alias): string
    {
        $pattern = $reference === '{{ class }}'
            ? '/(?<!class )\{\{ class \}\}/'
            : '/(?<![\\\\$\w>:])(?<!class )'.preg_quote($reference, '/').'\b(?!\\\\)/';

        return implode("\n", array_map(static function (string $line) use ($import, $pattern, $alias) {
            return match (true) {
                $line === "use {$import};" => "use {$import} as {$alias};",
                str_starts_with($line, 'use ') || str_starts_with($line, 'namespace ') => $line,
                default => (string) preg_replace($pattern, $alias, $line),
            };
        }, explode("\n", $stub)));
    }

    /**
     * Write the given file of the component.
     */
    protected function put(Component $component, string $relativePath, string $content): void
    {
        $path = join_paths($component->path, ...explode('/', $relativePath));

        $this->filesystem->ensureDirectoryExists(dirname($path));
        $this->filesystem->put($path, $content);
    }

    /**
     * Get the stub replacements for the given component.
     *
     * @return array<string, string>
     */
    protected function replacements(Component $component): array
    {
        return [
            '{{ package }}' => $component->package,
            '{{ component }}' => $component->name,
            '{{ class }}' => $component->class,
            '{{ title }}' => $component->title,
            '{{ namespace }}' => $component->namespace,
            '{{ escapedNamespace }}' => str_replace('\\', '\\\\', $component->namespace),
            '{{ type }}' => $this->type(),
            '{{ provider }}' => $this->serviceProvider(),
            '{{ entry }}' => $this->entrypoint(),
            '{{ nova }}' => $this->novaVersionConstraint(),
            '{{ hot }}' => implode("\n", array_map(
                static fn (string $theme) => "/{$component->outputDirectory($theme)}/hot",
                $component->themes,
            )),
        ];
    }

    /**
     * Get the commands to run once the component is generated.
     *
     * @return array<int, string>
     */
    protected function nextSteps(Component $component): array
    {
        $cwd = (string) getcwd();

        $directory = str_starts_with($component->path, rtrim($cwd, DIRECTORY_SEPARATOR).DIRECTORY_SEPARATOR)
            ? substr($component->path, strlen(rtrim($cwd, DIRECTORY_SEPARATOR)) + 1)
            : $component->path;

        return array_values(array_filter([
            $component->path !== $cwd ? 'cd '.(str_contains($directory, ' ') ? "\"{$directory}\"" : $directory) : null,
            'composer install',
            'npm install',
            'php vendor/bin/testbench nova:devtool setup',
            'composer run serve',
        ]));
    }

    /**
     * Get the path to the component stubs.
     */
    protected function stubPath(): string
    {
        return join_paths(__DIR__, '..', '..', '..', 'stubs', 'components');
    }
}
