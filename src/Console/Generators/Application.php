<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Composer\InstalledVersions;
use Symfony\Component\Console\Application as SymfonyApplication;

class Application extends SymfonyApplication
{
    /**
     * Construct a new Nova Devtool console application.
     */
    public function __construct()
    {
        parent::__construct('Laravel Nova Devtool', static::version());

        $this->addCommands([
            new AssetCommand,
            new CardCommand,
            new FieldCommand,
            new FilterCommand,
            new MigrateToViteCommand,
            new PluginCommand,
            new ResourceToolCommand,
            new ToolCommand,
        ]);
    }

    /**
     * Get the installed Nova Devtool version.
     */
    public static function version(): string
    {
        return InstalledVersions::isInstalled('laravel/nova-devtool')
            ? (InstalledVersions::getPrettyVersion('laravel/nova-devtool') ?? 'dev')
            : 'dev';
    }
}
