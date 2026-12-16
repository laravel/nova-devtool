<?php

namespace Laravel\Nova\DevTool\Console\Actions;

class SetupWorkbench extends Action
{
    /**
     * Setup Nova Workbench.
     */
    public function handle(): int
    {
        (new InstallNovaDevtoolPackage($this->command, $this->filesystem, $this->manifest))->handle();

        return $this->command->call('workbench:install', [
            '--devtool' => true,
        ]);
    }
}
