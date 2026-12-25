<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:plugin', description: 'Create a new Laravel Nova plugin (requires Laravel Nova 6)')]
class PluginCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'plugin';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'plugin';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function entrypoint(): string
    {
        return 'plugin';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function serviceProvider(): string
    {
        return 'PluginServiceProvider';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function novaVersionConstraint(): string
    {
        return '^6.0';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function supportsLaravelMix(): bool
    {
        return false;
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function renames(): array
    {
        return [
            'src/Plugin.php' => 'src/{{ class }}.php',
        ];
    }
}
