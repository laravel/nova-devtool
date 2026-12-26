<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:card', description: 'Create a new Laravel Nova card')]
class CardCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'card';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'card';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function entrypoint(): string
    {
        return 'card';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function serviceProvider(): string
    {
        return 'CardServiceProvider';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function renames(): array
    {
        return [
            'src/Card.php' => 'src/{{ class }}.php',
        ];
    }
}
