<?php

namespace Laravel\Nova\DevTool\Console;

use Illuminate\Console\Command;
use Illuminate\Console\ConfirmableTrait;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use Symfony\Component\Console\Attribute\AsCommand;

use function Orchestra\Sidekick\join_paths;

#[AsCommand(name: 'nova:enable-vue-devtool', description: 'Enable Vue DevTool for Laravel Nova')]
class EnableVueDevToolCommand extends Command
{
    use Concerns\InteractsWithProcess;
    use ConfirmableTrait;

    /** {@inheritDoc} */
    #[\Override]
    protected function configure(): void
    {
        parent::configure();

        if (defined('TESTBENCH_WORKING_PATH')) {
            $this->setHidden(true);
        }
    }

    /**
     * Execute the console command.
     */
    public function handle(Filesystem $filesystem, PackageManifest $manifest): int
    {
        if (! $this->confirmToProceed()) {
            return self::FAILURE;
        }

        $novaVendorPath = join_paths($manifest->vendorPath, 'laravel', 'nova');

        $publicPath = join_paths($novaVendorPath, 'public');
        $publicCachePath = join_paths($novaVendorPath, 'public-cached');
        $webpackFile = join_paths($novaVendorPath, 'webpack.mix.js');

        // Nova 6 compiles its assets using Vite, Nova 5 using Laravel Mix...
        $usesVite = $filesystem->glob(join_paths($novaVendorPath, 'vite.config.*')) !== [];

        if (! $filesystem->isDirectory($publicCachePath)) {
            $filesystem->makeDirectory($publicCachePath);

            $filesystem->copyDirectory($publicPath, $publicCachePath);
            $filesystem->put(join_paths($publicCachePath, '.gitignore'), '*');
        }

        if (! $usesVite && ! $filesystem->isFile($webpackFile)) {
            $filesystem->copy("{$webpackFile}.dist", $webpackFile);
        }

        $this->executeCommand(['npm set progress=false', 'npm ci'], $novaVendorPath);
        $filesystem->put(join_paths($novaVendorPath, 'node_modules', '.gitignore'), '*');

        // Vite's `dev` script starts a long-running dev server, `build:dev` compiles a development build instead. Vite
        // keeps bundling Vue's production build in development mode, unless `NODE_ENV` is set to `development`...
        if ($usesVite) {
            $this->executeCommand(['npm set progress=false', 'npm run build:dev'], $novaVendorPath, ['NODE_ENV' => 'development']);
        } else {
            $this->executeCommand(['npm set progress=false', 'npm run dev'], $novaVendorPath);
        }

        $this->call('vendor:publish', ['--tag' => 'nova-assets', '--force' => true]);

        return self::SUCCESS;
    }
}
