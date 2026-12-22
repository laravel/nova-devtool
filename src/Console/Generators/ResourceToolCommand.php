<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:resource-tool', description: 'Create a new Laravel Nova resource tool')]
class ResourceToolCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'resource tool';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'resource-tool';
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
