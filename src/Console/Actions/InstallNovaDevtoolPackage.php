<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use InvalidArgumentException;

use function Laravel\Prompts\select;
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

        $this->executeCommand([
            'npm set progress=false',
            sprintf('npm install --save-dev "laravel-nova-devtool@file:vendor/laravel/nova-devtool/%s"', $bundler),
        ], package_path());

        if ($bundler === 'mix') {
            $this->components->info('Laravel Mix is now installed by Nova Devtool: you may remove `laravel-mix`, `vue-loader`, `webpack` and `@vue/compiler-sfc` from `package.json`, if present.');
        }

        return self::SUCCESS;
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
     * Nova Devtool's root package (installed by 1.x) doesn't install a bundler, and is replaced.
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
