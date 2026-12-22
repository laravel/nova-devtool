<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:field', description: 'Create a new Laravel Nova field')]
class FieldCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'field';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'field';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function entrypoint(): string
    {
        return 'field';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function serviceProvider(): string
    {
        return 'FieldServiceProvider';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function renames(): array
    {
        return [
            'src/Field.php' => 'src/{{ class }}.php',
        ];
    }
}
