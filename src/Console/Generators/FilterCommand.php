<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:filter', description: 'Create a new Laravel Nova filter')]
class FilterCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'filter';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'filter';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function entrypoint(): string
    {
        return 'filter';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function serviceProvider(): string
    {
        return 'FilterServiceProvider';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function devDependencies(Component $component): array
    {
        return $component->supports('vue') ? [
            'es-toolkit' => '^1.54.0',
        ] : [];
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function renames(): array
    {
        return [
            'src/Filter.php' => 'src/{{ class }}.php',
        ];
    }
}
