<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use Laravel\Nova\DevTool\Console\Contracts\ExecutesActions;
use Orchestra\Testbench\Foundation\Console\Actions\GeneratesFile;

use function Orchestra\Sidekick\Filesystem\join_paths;
use function Orchestra\Testbench\package_path;

class InstallTypeScriptConfiguration extends Action
{
    /**
     * Construct a new action.
     */
    public function __construct(
        ExecutesActions $command,
        Filesystem $filesystem,
        PackageManifest $manifest,
        protected bool $confirmation = false,
    ) {
        parent::__construct($command, $filesystem, $manifest);
    }

    /**
     * Install `tsconfig.json` configuration.
     */
    public function handle(): int
    {
        (new GeneratesFile(
            filesystem: $this->filesystem,
            components: $this->components,
            force: false,
            confirmation: $this->confirmation,
        ))->handle(
            join_paths(__DIR__, '..', 'stubs', 'tsconfig.json'),
            package_path('tsconfig.json')
        );

        return self::SUCCESS;
    }
}
