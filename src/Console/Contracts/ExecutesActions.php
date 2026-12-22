<?php

namespace Laravel\Nova\DevTool\Console\Contracts;

use Illuminate\Console\OutputStyle;
use Symfony\Component\Console\Command\Command;

interface ExecutesActions
{
    /**
     * Get the output implementation.
     *
     * @return OutputStyle
     */
    public function getOutput();

    /**
     * Get the value of a command option.
     *
     * @param  string|null  $key
     * @return string|array|bool|null
     */
    public function option($key = null);

    /**
     * Call another console command.
     *
     * @param  Command|string  $command
     * @return int
     */
    public function call($command, array $arguments = []);

    /**
     * Run the given command as a process.
     *
     * @param  array<int, string>|string  $command
     */
    public function executeCommand(array|string $command, string $path): void;
}
