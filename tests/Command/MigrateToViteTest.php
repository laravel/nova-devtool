<?php

namespace Tests\Command;

use Illuminate\Filesystem\Filesystem;
use Laravel\Nova\DevTool\Console\DevToolCommand;
use PHPUnit\Framework\Attributes\Test;

use function Orchestra\Sidekick\join_paths;

class MigrateToViteTest extends CommandTestCase
{
    /**
     * The commands executed by `nova:devtool`.
     *
     * @var array<int, string>
     */
    public static array $executedCommands = [];

    /** {@inheritDoc} */
    #[\Override]
    protected function setUp(): void
    {
        static::$executedCommands = [];

        $this->afterApplicationCreated(function () {
            $this->app->bind(DevToolCommand::class, static fn () => new class extends DevToolCommand
            {
                protected function executeCommand(array|string $command, string $path): void
                {
                    array_push(MigrateToViteTest::$executedCommands, ...(array) $command);
                }
            });

            $this->createLaravelMixComponent();
        });

        parent::setUp();
    }

    #[Test]
    public function it_migrates_a_laravel_mix_component_to_vite()
    {
        $this->artisan('nova:devtool', ['action' => 'migrate-to-vite', '--no-interaction' => true])
            ->assertSuccessful();

        $this->assertFileDoesNotExist($this->path('webpack.mix.js'));
        $this->assertFileDoesNotExist($this->path('dist/mix-manifest.json'));

        $this->assertStringContainsString("import nova from 'laravel-nova-devtool'", file_get_contents($this->path('vite.config.mjs')));
        $this->assertStringContainsString("input: 'resources/js/tool.js',", file_get_contents($this->path('vite.config.mjs')));

        $this->assertStringStartsWith(
            "import '../css/tool.css'\n",
            file_get_contents($this->path('resources/js/tool.js'))
        );

        $package = json_decode(file_get_contents($this->path('package.json')), true);

        $this->assertSame([
            'lint' => 'eslint resources/js',
            'dev' => 'vite',
            'build' => 'vite build',
            'prod' => 'vite build',
            'production' => 'vite build',
        ], $package['scripts']);
        $this->assertSame(['lodash' => '^4.17.21'], $package['devDependencies']);

        $this->assertStringContainsString(
            "Nova::vite('price-tracker', __DIR__.'/../dist');",
            file_get_contents($this->path('src/ToolServiceProvider.php'))
        );

        $this->assertSame("/node_modules\n/dist/hot\n", file_get_contents($this->path('.gitignore')));

        $this->assertContains(
            'npm install --save-dev "laravel-nova-devtool@file:vendor/laravel/nova-devtool/vite"',
            static::$executedCommands
        );
    }

    #[Test]
    public function it_does_not_migrate_components_using_require()
    {
        file_put_contents(
            $this->path('resources/js/tool.js'),
            "Nova.booting(app => app.component('tool', require('./components/Tool').default))\n"
        );

        $this->artisan('nova:devtool', ['action' => 'migrate-to-vite', '--no-interaction' => true])
            ->assertFailed();

        $this->assertFileExists($this->path('webpack.mix.js'));
        $this->assertFileDoesNotExist($this->path('vite.config.mjs'));
        $this->assertSame([], static::$executedCommands);
    }

    #[Test]
    public function it_does_not_migrate_components_with_multiple_entrypoints()
    {
        file_put_contents(
            $this->path('webpack.mix.js'),
            "mix.setPublicPath('dist').js('resources/js/tool.js', 'js').js('resources/js/other.js', 'js')\n"
        );

        $this->artisan('nova:devtool', ['action' => 'migrate-to-vite', '--no-interaction' => true])
            ->assertFailed();

        $this->assertFileDoesNotExist($this->path('vite.config.mjs'));
    }

    #[Test]
    public function it_does_not_migrate_components_already_using_vite()
    {
        file_put_contents($this->path('vite.config.mjs'), '');

        $this->artisan('nova:devtool', ['action' => 'migrate-to-vite', '--no-interaction' => true])
            ->assertFailed();

        $this->assertFileExists($this->path('webpack.mix.js'));
    }

    #[Test]
    public function it_requires_webpack_mix_js()
    {
        unlink($this->path('webpack.mix.js'));

        $this->artisan('nova:devtool', ['action' => 'migrate-to-vite', '--no-interaction' => true])
            ->assertFailed();

        $this->assertFileDoesNotExist($this->path('vite.config.mjs'));
    }

    protected function createLaravelMixComponent(): void
    {
        $filesystem = new Filesystem;

        foreach (['resources/js', 'resources/css', 'src', 'dist'] as $directory) {
            $filesystem->ensureDirectoryExists($this->path($directory));
        }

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
        file_put_contents($this->path('.gitignore'), "/node_modules\n");

        file_put_contents($this->path('package.json'), json_encode([
            'private' => true,
            'scripts' => [
                'dev' => 'npm run development',
                'development' => 'mix',
                'watch' => 'mix watch',
                'prod' => 'npm run production',
                'production' => 'mix --production',
                'lint' => 'eslint resources/js',
            ],
            'devDependencies' => [
                'laravel-mix' => '^6.0.49',
                'laravel-nova-devtool' => 'file:vendor/laravel/nova-devtool/mix',
                'lodash' => '^4.17.21',
                'vue-loader' => '^17.4.2',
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

    protected function path(string $path): string
    {
        return join_paths(static::stubWorkingPath(), ...explode('/', $path));
    }
}
