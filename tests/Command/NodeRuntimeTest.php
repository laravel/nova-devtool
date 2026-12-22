<?php

namespace Tests\Command;

use Laravel\Nova\DevTool\Console\NodeRuntime;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use Symfony\Component\Process\ExecutableFinder;

class NodeRuntimeTest extends CommandTestCase
{
    #[Test]
    #[DataProvider('runtimeDataProvider')]
    public function it_validates_the_node_version(?array $detected, ?string $expected)
    {
        NodeRuntime::detectUsing(static fn () => $detected);

        $this->assertSame($expected, NodeRuntime::validate());
    }

    public static function runtimeDataProvider(): iterable
    {
        yield 'minimum node version' => [['runtime' => 'node', 'version' => '22.12.0'], null];
        yield 'newer node version' => [['runtime' => 'node', 'version' => '24.1.0'], null];
        yield 'bun compatible with a supported node version' => [['runtime' => 'bun', 'version' => '24.3.0'], null];
        yield 'node 20' => [
            ['runtime' => 'node', 'version' => '20.19.4'],
            'Nova Devtool requires Node.js 22.12.0 or later, [20.19.4] found.',
        ];
        yield 'node 22 before vite support' => [
            ['runtime' => 'node', 'version' => '22.11.0'],
            'Nova Devtool requires Node.js 22.12.0 or later, [22.11.0] found.',
        ];
        yield 'bun compatible with an unsupported node version' => [
            ['runtime' => 'bun', 'version' => '20.12.0'],
            'Nova Devtool requires Node.js 22.12.0 or later, the installed Bun is compatible with Node.js [20.12.0].',
        ];
        yield 'no runtime' => [
            null,
            'Unable to find Node.js: Nova Devtool requires Node.js 22.12.0 or later (or Bun compatible with it).',
        ];
    }

    #[Test]
    public function it_detects_the_installed_node_version()
    {
        if (is_null((new ExecutableFinder)->find('node'))) {
            $this->markTestSkipped('Node.js is not installed.');
        }

        NodeRuntime::detectUsing(null);

        $detected = NodeRuntime::detect();

        $this->assertSame('node', $detected['runtime'] ?? null);
        $this->assertMatchesRegularExpression('/^\d+\.\d+\.\d+$/', $detected['version']);
    }

    #[Test]
    public function it_does_not_install_npm_packages_using_an_unsupported_node_version()
    {
        NodeRuntime::detectUsing(static fn () => ['runtime' => 'node', 'version' => '20.19.4']);

        $this->artisan('nova:devtool', ['action' => 'install', '--no-interaction' => true])
            ->expectsOutputToContain('Nova Devtool requires Node.js 22.12.0 or later, [20.19.4] found.')
            ->assertFailed();
    }
}
