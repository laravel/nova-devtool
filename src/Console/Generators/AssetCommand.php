<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'component:asset', description: 'Create a new Laravel Nova asset')]
class AssetCommand extends GeneratorCommand
{
    /** {@inheritDoc} */
    #[\Override]
    protected function type(): string
    {
        return 'asset';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function stubDirectory(): string
    {
        return 'asset';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function entrypoint(): string
    {
        return 'asset';
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function serviceProvider(): string
    {
        return 'AssetServiceProvider';
    }
}
