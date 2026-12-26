<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use InvalidArgumentException;
use Orchestra\Sidekick\Console\PackageManager;

use function Laravel\Prompts\select;
use function Orchestra\Sidekick\Filesystem\join_paths;
use function Orchestra\Testbench\package_path;

class InstallNovaDevtoolPackage extends Action
{
    /**
     * The asset bundlers that Nova Devtool ships a package for.
     *
     * @var array<string, string>
     */
    public const ASSET_BUNDLERS = [
        'vite' => 'Vite',
        'mix' => 'Laravel Mix',
    ];

    /**
     * Install `laravel-nova-devtool` to `package.json`, from the `vite` or `mix` package.
     */
    public function handle(): int
    {
        $requested = $this->requestedAssetBundler();

        if (! is_null($installed = $this->installedAssetBundler())) {
            if (! is_null($requested) && $requested !== $installed) {
                $this->components->warn(sprintf(
                    '`laravel-nova-devtool` is already installed from the [%s] package, it was not replaced with the [%s] package.',
                    $installed,
                    $requested,
                ));
            }

            return self::SUCCESS;
        }

        $bundler = $requested ?? $this->detectAssetBundler() ?? $this->promptForAssetBundler();

        $this->install($bundler);

        if ($bundler === 'mix') {
            $this->components->info('Laravel Mix is now installed by Nova Devtool: you may remove `laravel-mix`, `vue-loader`, `webpack` and `@vue/compiler-sfc` from `package.json`, if present.');
        }

        return self::SUCCESS;
    }

    /**
     * Install the asset bundler's package as `laravel-nova-devtool`, using the given package manager.
     *
     * @param  'vite'|'mix'  $bundler
     */
    public function install(string $bundler, ?PackageManager $packageManager = null): void
    {
        $packageManager ??= $this->packageManager();

        $packages = [sprintf('laravel-nova-devtool@file:vendor/laravel/nova-devtool/%s', $bundler)];

        // The component's own `vite.config.*` or `webpack.mix.js` imports the bundler and its plugins, so they must be resolvable
        // from the component: they're installed explicitly. Yarn doesn't install peer dependencies, pnpm keeps them out of the
        // component's reach, and NPM skips them when `vendor/laravel/nova-devtool` is a symlink (a Composer path repository).
        foreach ($this->requiredPeerDependencies($bundler) as $name => $constraint) {
            $packages[] = sprintf('%s@%s', $name, $constraint);
        }

        $this->executeCommand($packageManager->installDevDependencies($packages), package_path());
    }

    /**
     * Get the peer dependencies of the asset bundler's package that aren't optional.
     *
     * @param  'vite'|'mix'  $bundler
     * @return array<string, string>
     */
    public function requiredPeerDependencies(string $bundler): array
    {
        return static::requiredPeerDependenciesOf($bundler);
    }

    /**
     * Get the peer dependencies of the given asset bundler's package that aren't optional.
     *
     * @param  'vite'|'mix'  $bundler
     * @return array<string, string>
     */
    public static function requiredPeerDependenciesOf(string $bundler): array
    {
        $package = json_decode((string) file_get_contents(join_paths(__DIR__, '..', '..', '..', $bundler, 'package.json')), true);

        return array_filter(
            $package['peerDependencies'] ?? [],
            static fn ($constraint, $name) => ($package['peerDependenciesMeta'][$name]['optional'] ?? false) !== true,
            ARRAY_FILTER_USE_BOTH,
        );
    }

    /**
     * Get the asset bundler requested using the `--vite` or `--mix` option.
     *
     * @return 'vite'|'mix'|null
     *
     * @throws InvalidArgumentException
     */
    public function requestedAssetBundler(): ?string
    {
        $vite = $this->command->option('vite') === true;
        $mix = $this->command->option('mix') === true;

        if ($vite && $mix) {
            throw new InvalidArgumentException('The [--vite] and [--mix] options cannot be used together.');
        }

        return match (true) {
            $vite => 'vite',
            $mix => 'mix',
            default => null,
        };
    }

    /**
     * Get the asset bundler `laravel-nova-devtool` is installed from (the `vite` or `mix` package).
     *
     * Nova Devtool's root package, which installs Laravel Mix, isn't one of them and is replaced.
     *
     * @return 'vite'|'mix'|null
     */
    public function installedAssetBundler(): ?string
    {
        $packageJson = package_path('package.json');

        if (! $this->filesystem->isFile($packageJson)) {
            return null;
        }

        $package = json_decode($this->filesystem->get($packageJson), true);

        $constraint = $package['devDependencies']['laravel-nova-devtool']
            ?? $package['dependencies']['laravel-nova-devtool']
            ?? null;

        if (is_string($constraint) && preg_match('#nova-devtool/(vite|mix)/?$#', $constraint, $matches) === 1) {
            return $matches[1];
        }

        return null;
    }

    /**
     * Detect the asset bundler from the package's configuration file.
     *
     * @return 'vite'|'mix'|null
     */
    public function detectAssetBundler(): ?string
    {
        if (! is_null(MigrateToVite::existingViteConfig($this->filesystem))) {
            return 'vite';
        }

        return $this->filesystem->isFile(package_path('webpack.mix.js')) ? 'mix' : null;
    }

    /**
     * Prompt for the asset bundler, using Vite when not interactive.
     *
     * @return 'vite'|'mix'
     */
    protected function promptForAssetBundler(): string
    {
        /** @var 'vite'|'mix' */
        return select(
            label: 'Which tool would you like to use to compile the assets?',
            options: static::ASSET_BUNDLERS,
            default: 'vite',
        );
    }
}
