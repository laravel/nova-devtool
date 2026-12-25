<?php

namespace Tests\Command;

use Illuminate\Filesystem\Filesystem;
use Illuminate\Support\Once;
use Laravel\Nova\DevTool\Console\Generators\Application;
use Laravel\Nova\DevTool\Console\Generators\MigrateToViteCommand;
use Laravel\Nova\DevTool\Console\NodeRuntime;
use Orchestra\Sidekick\Env;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Console\Tester\CommandTester;

use function Orchestra\Sidekick\Filesystem\join_paths;

class MigrateToViteCommandTest extends TestCase
{
    /**
     * The component's directory.
     */
    protected string $workingPath;

    /**
     * The working directory before the test.
     */
    protected string $originalWorkingPath;

    /**
     * The commands executed by `migrate-to-vite`.
     *
     * @var array<int, string>
     */
    public static array $executedCommands = [];

    /** {@inheritDoc} */
    #[\Override]
    protected function setUp(): void
    {
        parent::setUp();

        // The constant takes precedence over the current directory: once defined, the command would migrate that path instead.
        if (defined('TESTBENCH_WORKING_PATH')) {
            $this->markTestSkipped(sprintf(
                '`TESTBENCH_WORKING_PATH` is already defined as [%s], run the command tests separately (e.g. `vendor/bin/pest tests/Command`).',
                TESTBENCH_WORKING_PATH,
            ));
        }

        static::$executedCommands = [];

        $this->originalWorkingPath = (string) getcwd();
        $this->workingPath = join_paths(sys_get_temp_dir(), 'nova-devtool-migrate-to-vite-'.bin2hex(random_bytes(4)));

        $this->createLaravelMixComponent();

        chdir($this->workingPath);

        Env::forget('TESTBENCH_WORKING_PATH');
        Once::flush();

        // The command is tested independently of the installed Node.js version.
        NodeRuntime::detectUsing(static fn () => ['runtime' => 'node', 'version' => NodeRuntime::MINIMUM_VERSION]);
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function tearDown(): void
    {
        if (! isset($this->originalWorkingPath)) {
            parent::tearDown();

            return;
        }

        NodeRuntime::detectUsing(null);

        Env::forget('TESTBENCH_WORKING_PATH');
        Once::flush();

        chdir($this->originalWorkingPath);

        (new Filesystem)->deleteDirectory($this->workingPath);

        parent::tearDown();
    }

    #[Test]
    public function it_is_registered_in_the_nova_devtool_console_application()
    {
        $this->assertInstanceOf(MigrateToViteCommand::class, (new Application)->find('migrate-to-vite'));
    }

    #[Test]
    public function it_migrates_the_laravel_mix_component_in_the_current_directory_to_vite()
    {
        $tester = $this->command();

        $tester->execute([], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();
        $this->assertStringContainsString('Run `npm run build` to compile its assets.', $tester->getDisplay());

        $this->assertFileDoesNotExist($this->path('webpack.mix.js'));
        $this->assertFileDoesNotExist($this->path('dist/mix-manifest.json'));
        $this->assertStringContainsString("input: 'resources/js/tool.js',", file_get_contents($this->path('vite.config.mjs')));
        $this->assertStringStartsWith("import '../css/tool.css'\n", file_get_contents($this->path('resources/js/tool.js')));
        $this->assertStringContainsString(
            "Nova::vite('price-tracker', __DIR__.'/../dist');",
            file_get_contents($this->path('src/ToolServiceProvider.php')),
        );

        $package = json_decode(file_get_contents($this->path('package.json')), true);

        $this->assertSame('vite build', $package['scripts']['build']);
        $this->assertSame(['lodash' => '^4.17.21'], $package['devDependencies']);

        $this->assertCount(1, static::$executedCommands);
        $this->assertStringStartsWith(
            'npm install --no-progress --save-dev laravel-nova-devtool@file:vendor/laravel/nova-devtool/vite ',
            static::$executedCommands[0],
        );
    }

    #[Test]
    public function it_installs_the_vite_package_using_the_given_package_manager()
    {
        $tester = $this->command();

        $tester->execute(['--package-manager' => 'yarn'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();
        $this->assertCount(1, static::$executedCommands);
        $this->assertStringStartsWith(
            'yarn add --dev laravel-nova-devtool@file:vendor/laravel/nova-devtool/vite ',
            static::$executedCommands[0],
        );
    }

    #[Test]
    public function it_rejects_unsupported_package_managers()
    {
        $tester = $this->command();

        $tester->execute(['--package-manager' => 'composer'], ['interactive' => false]);

        $this->assertSame(MigrateToViteCommand::FAILURE, $tester->getStatusCode());
        $this->assertStringContainsString('Unable to use [composer] package manager', $tester->getDisplay());
        $this->assertSame([], static::$executedCommands);
    }

    #[Test]
    public function it_requires_nova_devtool_2_installed_in_the_component()
    {
        (new Filesystem)->deleteDirectory($this->path('vendor'));

        $tester = $this->command();

        $tester->execute([], ['interactive' => false]);

        $this->assertSame(MigrateToViteCommand::FAILURE, $tester->getStatusCode());
        $this->assertStringContainsString('composer require --dev laravel/nova-devtool:^3.0', $tester->getDisplay());
        $this->assertFileExists($this->path('webpack.mix.js'));
        $this->assertFileDoesNotExist($this->path('vite.config.mjs'));
    }

    #[Test]
    public function it_requires_webpack_mix_js()
    {
        unlink($this->path('webpack.mix.js'));

        $tester = $this->command();

        $tester->execute([], ['interactive' => false]);

        $this->assertSame(MigrateToViteCommand::FAILURE, $tester->getStatusCode());
        $this->assertStringContainsString('Unable to find `webpack.mix.js`', $tester->getDisplay());
        $this->assertFileDoesNotExist($this->path('vite.config.mjs'));
    }

    /**
     * Create the command tester, recording the commands executed instead of running them.
     */
    protected function command(): CommandTester
    {
        $application = new Application;

        // An anonymous class doesn't inherit the `#[AsCommand]` attribute, so it's named explicitly.
        $command = new class extends MigrateToViteCommand
        {
            public function executeCommand(array|string $command, string $path, array $env = []): void
            {
                array_push(MigrateToViteCommandTest::$executedCommands, ...(array) $command);
            }
        };

        $application->addCommand($command->setName('migrate-to-vite'));

        return new CommandTester($application->find('migrate-to-vite'));
    }

    /**
     * Create a Laravel Mix component requiring Nova Devtool 2.
     */
    protected function createLaravelMixComponent(): void
    {
        $filesystem = new Filesystem;

        foreach (['resources/js', 'resources/css', 'src', 'dist', 'vendor/laravel/nova-devtool/vite'] as $directory) {
            $filesystem->ensureDirectoryExists($this->path($directory));
        }

        file_put_contents($this->path('vendor/laravel/nova-devtool/vite/package.json'), '{}');

        file_put_contents($this->path('webpack.mix.js'), <<<'JS'
let mix = require('laravel-mix')
mix.extend('nova', new require('laravel-nova-devtool'))

mix
  .setPublicPath('dist')
  .js('resources/js/tool.js', 'js')
  .vue({ version: 3 })
  .css('resources/css/tool.css', 'css')
  .nova('acme/price-tracker')
  .version()
JS);

        file_put_contents($this->path('resources/js/tool.js'), "import Tool from './pages/Tool'\n\nNova.inertia('PriceTracker', Tool)\n");
        file_put_contents($this->path('resources/css/tool.css'), "/* Tool styles */\n");
        file_put_contents($this->path('dist/mix-manifest.json'), '{}');

        file_put_contents($this->path('package.json'), json_encode([
            'private' => true,
            'scripts' => [
                'development' => 'mix',
                'production' => 'mix --production',
            ],
            'devDependencies' => [
                'laravel-mix' => '^6.0.49',
                'laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool/mix',
                'lodash' => '^4.17.21',
            ],
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

        file_put_contents($this->path('src/ToolServiceProvider.php'), <<<'PHP'
<?php

namespace Acme\PriceTracker;

use Illuminate\Support\ServiceProvider;
use Laravel\Nova\Nova;

class ToolServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Nova::serving(function () {
            Nova::mix('price-tracker', __DIR__.'/../dist/mix-manifest.json');
        });
    }
}
PHP);
    }

    /**
     * Get the path to the given file in the component.
     */
    protected function path(string $path): string
    {
        return join_paths($this->workingPath, ...explode('/', $path));
    }
}
