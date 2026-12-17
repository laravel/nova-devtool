<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use Illuminate\Console\Command;
use Illuminate\Console\View\Components\Factory;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\DevToolCommand;
use Laravel\Nova\DevTool\Console\PackageManager;

use function Orchestra\Testbench\package_path;

abstract class Action
{
    /**
     * The action executed successfully.
     */
    public const SUCCESS = Command::SUCCESS;

    /**
     * The action failed.
     */
    public const FAILURE = Command::FAILURE;

    /**
     * The console components factory.
     */
    protected Factory $components;

    /**
     * Construct a new action.
     */
    public function __construct(
        protected DevToolCommand $command,
        protected Filesystem $filesystem,
        protected PackageManifest $manifest,
    ) {
        $this->components = new Factory($command->getOutput());
    }

    /**
     * Execute the action.
     */
    abstract public function handle(): int;

    /**
     * Get the package manager requested using the `--package-manager` option, or detected from the package.
     *
     * @throws InvalidArgumentException
     */
    public function packageManager(): PackageManager
    {
        $requested = $this->command->option('package-manager');

        if (is_string($requested) && $requested !== '') {
            return PackageManager::tryFrom(strtolower($requested)) ?? throw new InvalidArgumentException(sprintf(
                'Unable to use [%s] package manager, supported package managers are: %s.',
                $requested,
                implode(', ', array_column(PackageManager::cases(), 'value')),
            ));
        }

        return PackageManager::detect($this->filesystem, package_path());
    }

    /**
     * Install the given NPM packages as development dependencies of the package.
     *
     * @param  array<int, string>  $packages
     */
    protected function installDevDependencies(array $packages): void
    {
        $this->executeCommand($this->packageManager()->installDevDependencies($packages), package_path());
    }

    /**
     * Run the given command as a process.
     *
     * @param  array<int, string>|string  $command
     */
    protected function executeCommand(array|string $command, string $path): void
    {
        $this->command->executeCommand($command, $path);
    }
}
