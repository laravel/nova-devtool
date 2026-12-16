<?php

namespace Tests\Command;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\Actions\InstallNovaDevtoolPackage;
use Laravel\Nova\DevTool\Console\DevToolCommand;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;

use function Orchestra\Sidekick\join_paths;

class AssetBundlerPackageTest extends CommandTestCase
{
    #[Test]
    #[DataProvider('packageJsonDataProvider')]
    public function it_detects_laravel_nova_devtool_installed_from_the_asset_bundler_package(?array $package, ?string $expected)
    {
        if (! is_null($package)) {
            file_put_contents(join_paths(static::stubWorkingPath(), 'package.json'), json_encode($package));
        }

        $this->assertSame($expected, $this->action()->installedAssetBundler());
    }

    public static function packageJsonDataProvider(): iterable
    {
        yield 'no package.json' => [null, null];
        yield 'not installed' => [['devDependencies' => []], null];
        yield 'root package' => [['devDependencies' => ['laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool']], null];
        yield 'vite package' => [['devDependencies' => ['laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool/vite']], 'vite'];
        yield 'mix package' => [['devDependencies' => ['laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool/mix']], 'mix'];
        yield 'mix package as a dependency' => [['dependencies' => ['laravel-nova-devtool' => 'file:../../vendor/laravel/nova-devtool/mix/']], 'mix'];
    }

    #[Test]
    #[DataProvider('configFileDataProvider')]
    public function it_detects_the_asset_bundler_from_the_config_file(?string $config, ?string $expected)
    {
        if (! is_null($config)) {
            file_put_contents(join_paths(static::stubWorkingPath(), $config), '');
        }

        $this->assertSame($expected, $this->action()->detectAssetBundler());
    }

    public static function configFileDataProvider(): iterable
    {
        yield 'no config' => [null, null];
        yield 'vite.config.js' => ['vite.config.js', 'vite'];
        yield 'vite.config.mjs' => ['vite.config.mjs', 'vite'];
        yield 'vite.config.ts' => ['vite.config.ts', 'vite'];
        yield 'webpack.mix.js' => ['webpack.mix.js', 'mix'];
    }

    #[Test]
    public function it_cannot_use_both_vite_and_mix_options()
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('The [--vite] and [--mix] options cannot be used together.');

        $this->artisan('nova:devtool', ['action' => 'setup', '--vite' => true, '--mix' => true])->run();
    }

    protected function action(): InstallNovaDevtoolPackage
    {
        return new InstallNovaDevtoolPackage(
            $this->app->make(DevToolCommand::class),
            new Filesystem,
            $this->app->make(PackageManifest::class),
        );
    }
}
