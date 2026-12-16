<?php

namespace Tests\Command;

use Laravel\Nova\DevTool\Console\DevToolCommand;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use ReflectionMethod;

use function Orchestra\Sidekick\join_paths;

class AssetBundlerPackageTest extends CommandTestCase
{
    #[Test]
    #[DataProvider('packageJsonDataProvider')]
    public function it_detects_laravel_nova_devtool_installed_from_the_asset_bundler_package(?array $package, bool $expected)
    {
        if (! is_null($package)) {
            file_put_contents(join_paths(static::stubWorkingPath(), 'package.json'), json_encode($package));
        }

        $method = new ReflectionMethod(DevToolCommand::class, 'installsAssetBundlerPackage');

        $this->assertSame($expected, $method->invoke($this->app->make(DevToolCommand::class)));
    }

    public static function packageJsonDataProvider(): iterable
    {
        yield 'no package.json' => [null, false];
        yield 'not installed' => [['devDependencies' => []], false];
        yield 'root package' => [['devDependencies' => ['laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool']], false];
        yield 'vite package' => [['devDependencies' => ['laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool/vite']], true];
        yield 'mix package' => [['devDependencies' => ['laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool/mix']], true];
        yield 'mix package as a dependency' => [['dependencies' => ['laravel-nova-devtool' => 'file:../../vendor/laravel/nova-devtool/mix/']], true];
    }
}
