<?php

namespace Tests\Command;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\Actions\InstallNovaDevtoolPackage;
use Laravel\Nova\DevTool\Console\DevToolCommand;
use Orchestra\Sidekick\Console\PackageManager;
use PHPUnit\Framework\Attributes\Test;
use Symfony\Component\Console\Input\ArrayInput;

use function Orchestra\Sidekick\join_paths;

class PackageManagerTest extends CommandTestCase
{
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
