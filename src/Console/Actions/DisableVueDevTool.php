<?php

namespace Laravel\Nova\DevTool\Console\Actions;

class DisableVueDevTool extends Action
{
    /**
     * Disables Vue DevTool.
     */
    public function handle(): int
    {
        return $this->command->call('nova:disable-vue-devtool', ['--force' => true]);
    }
}
