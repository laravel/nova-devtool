<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use Illuminate\Console\Command;
use Illuminate\Console\View\Components\Factory;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use Laravel\Nova\DevTool\Console\DevToolCommand;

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
     * Run the given command as a process.
     *
     * @param  array<int, string>|string  $command
     */
    protected function executeCommand(array|string $command, string $path): void
    {
        $this->command->executeCommand($command, $path);
    }
}
