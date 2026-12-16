<?php

namespace Laravel\Nova\DevTool\Console\Actions;

class EnableVueDevTool extends Action
{
    /**
     * Enables Vue DevTool.
     */
    public function handle(): int
    {
        return $this->command->call('nova:enable-vue-devtool', ['--force' => true]);
    }
}
