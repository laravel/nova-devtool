<?php

namespace Tests\Command;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\Actions\InstallNovaDevtoolPackage;
use Laravel\Nova\DevTool\Console\DevToolCommand;
use Laravel\Nova\DevTool\Console\PackageManager;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use Symfony\Component\Console\Input\ArrayInput;

use function Orchestra\Sidekick\join_paths;

class PackageManagerTest extends CommandTestCase
{
    #[Test]
    #[DataProvider('detectionDataProvider')]
    public function it_detects_the_package_manager(array $files, PackageManager $expected)
    {
        foreach ($files as $file => $content) {
            file_put_contents(join_paths(static::stubWorkingPath(), $file), $content);
        }

        $this->assertSame($expected, PackageManager::detect(new Filesystem, static::stubWorkingPath()));
    }

    public static function detectionDataProvider(): iterable
    {
        yield 'nothing' => [[], PackageManager::Npm];
        yield 'package-lock.json' => [['package-lock.json' => '{}'], PackageManager::Npm];
        yield 'pnpm-lock.yaml' => [['pnpm-lock.yaml' => ''], PackageManager::Pnpm];
        yield 'yarn.lock' => [['yarn.lock' => ''], PackageManager::Yarn];
        yield 'bun.lock' => [['bun.lock' => ''], PackageManager::Bun];
        yield 'bun.lockb' => [['bun.lockb' => ''], PackageManager::Bun];
        yield 'packageManager field' => [['package.json' => '{"packageManager":"pnpm@10.12.1"}'], PackageManager::Pnpm];
        yield 'packageManager field over lockfile' => [
            ['package.json' => '{"packageManager":"yarn@4.9.2"}', 'package-lock.json' => '{}'],
            PackageManager::Yarn,
        ];
        yield 'unknown packageManager field' => [['package.json' => '{"packageManager":"deno@2.0.0"}', 'bun.lock' => ''], PackageManager::Bun];
    }

    #[Test]
    public function it_builds_the_install_commands()
    {
        $this->assertSame(['npm set progress=false', 'npm install --save-dev vue axios'], PackageManager::Npm->installDevDependencies(['vue', 'axios']));
        $this->assertSame(['pnpm add --save-dev vue axios'], PackageManager::Pnpm->installDevDependencies(['vue', 'axios']));
        $this->assertSame(['yarn add --dev vue axios'], PackageManager::Yarn->installDevDependencies(['vue', 'axios']));
        $this->assertSame(['bun add --dev vue axios'], PackageManager::Bun->installDevDependencies(['vue', 'axios']));

        $this->assertSame('pnpm run build', PackageManager::Pnpm->runScript('build'));

        $this->assertTrue(PackageManager::Npm->hoistsPeerDependencies());
        $this->assertFalse(PackageManager::Pnpm->hoistsPeerDependencies());
        $this->assertFalse(PackageManager::Yarn->hoistsPeerDependencies());
        $this->assertFalse(PackageManager::Bun->hoistsPeerDependencies());
    }

    #[Test]
    public function it_uses_the_requested_package_manager()
    {
        file_put_contents(join_paths(static::stubWorkingPath(), 'yarn.lock'), '');

        $this->assertSame(PackageManager::Yarn, $this->action([])->packageManager());
        $this->assertSame(PackageManager::Bun, $this->action(['--package-manager' => 'bun'])->packageManager());
    }

    #[Test]
    public function it_cannot_use_an_unsupported_package_manager()
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Unable to use [deno] package manager, supported package managers are: npm, pnpm, yarn, bun.');

        $this->action(['--package-manager' => 'deno'])->packageManager();
    }

    #[Test]
    public function it_lists_the_required_peer_dependencies()
    {
        $peers = $this->action([])->requiredPeerDependencies('vite');

        $this->assertArrayHasKey('vite', $peers);
        $this->assertArrayHasKey('@vitejs/plugin-vue', $peers);
        $this->assertArrayNotHasKey('axios', $peers);
    }

    protected function action(array $options): InstallNovaDevtoolPackage
    {
        $command = $this->app->make(DevToolCommand::class);
        $command->setLaravel($this->app);
        $command->setInput(new ArrayInput(
            ['action' => 'install', ...$options],
            $command->getDefinition(),
        ));

        return new InstallNovaDevtoolPackage($command, new Filesystem, $this->app->make(PackageManifest::class));
    }
}
