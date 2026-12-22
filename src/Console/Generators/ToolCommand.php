<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:tool', description: 'Create a new Laravel Nova tool')]
class ToolCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'tool';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'tool';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function entrypoint(): string
    {
        return 'tool';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function serviceProvider(): string
    {
        return 'ToolServiceProvider';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function renames(): array
    {
        return [
            'src/Tool.php' => 'src/{{ class }}.php',
        ];
    }
}
