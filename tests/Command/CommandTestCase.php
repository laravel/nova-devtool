<?php

namespace Tests\Command;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Filesystem\Filesystem;
use Laravel\Nova\DevTool\Console\NodeRuntime;
use Laravel\Nova\DevTool\DevToolServiceProvider;
use Orchestra\Canvas\Core\LaravelServiceProvider as CanvasCoreServiceProvider;
use Orchestra\Canvas\LaravelServiceProvider as CanvasServiceProvider;
use Orchestra\Testbench\Foundation\Config;
use Orchestra\Testbench\Foundation\TestbenchServiceProvider;
use Orchestra\Testbench\TestCase;
use Orchestra\Workbench\Workbench;
use Orchestra\Workbench\WorkbenchServiceProvider;
use RuntimeException;
use Workbench\Database\Seeders\DatabaseSeeder as WorkbenchDatabaseSeeder;

use function Orchestra\Sidekick\join_paths;
use function Orchestra\Testbench\default_skeleton_path;

abstract class CommandTestCase extends TestCase
{
    /** {@inheritDoc} */
    #[\Override]
    protected function setUp(): void
    {
        $filesystem = new Filesystem;
        $workingPath = static::stubWorkingPath();

        // The constant takes precedence over `$_ENV['TESTBENCH_WORKING_PATH']`: once defined (e.g. by `defineTestbenchPackagePath()`
        // when tests run in another order), the commands would write to that path instead of the stub working path.
        if (defined('TESTBENCH_WORKING_PATH')) {
            $this->markTestSkipped(sprintf(
                '`TESTBENCH_WORKING_PATH` is already defined as [%s], run the command tests separately (e.g. `vendor/bin/pest tests/Command`).',
                TESTBENCH_WORKING_PATH,
            ));
        }

        // The commands are tested independently of the installed Node.js version.
        NodeRuntime::detectUsing(static fn () => ['runtime' => 'node', 'version' => NodeRuntime::MINIMUM_VERSION]);

        $this->beforeApplicationDestroyed(function () use ($filesystem, $workingPath) {
            NodeRuntime::detectUsing(null);
            $filesystem->deleteDirectory($workingPath);
            unset($_ENV['TESTBENCH_WORKING_PATH']);
            Workbench::flush();
        });

        $_ENV['TESTBENCH_WORKING_PATH'] = $workingPath;
        $filesystem->ensureDirectoryExists($workingPath);
        $filesystem->copy(join_paths(__DIR__, 'stubs', 'composer.json'), join_paths($workingPath, 'composer.json'));
        $filesystem->copy(join_paths(__DIR__, 'stubs', 'phpunit.xml.dist'), join_paths($workingPath, 'phpunit.xml.dist'));

        parent::setUp();
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function getPackageProviders($app)
    {
        return [
            TestbenchServiceProvider::class,
            WorkbenchServiceProvider::class,
            CanvasServiceProvider::class,
            CanvasCoreServiceProvider::class,
            DevToolServiceProvider::class,
        ];
    }

    protected function defineEnvironment($app)
    {
        if (! defined('TESTBENCH_CORE')) {
            define('TESTBENCH_CORE', true);
        }
    }

    /**
     * Assert `workbench:devtool` or `workbench:install --devtool` command executed.
     */
    protected function assertCommandExecutedWithDevTool(bool $prefix = true): void
    {
        $workingPath = static::stubWorkingPath();

        $this->assertDirectoryExists(join_paths($workingPath, 'workbench', 'app'));
        $this->assertDirectoryExists(join_paths($workingPath, 'workbench', 'app', 'Models'));
        $this->assertDirectoryExists(join_paths($workingPath, 'workbench', 'app', 'Providers'));
        $this->assertDirectoryExists(join_paths($workingPath, 'workbench', 'database'));
        $this->assertDirectoryExists(join_paths($workingPath, 'workbench', 'database', 'factories'));
        $this->assertDirectoryExists(join_paths($workingPath, 'workbench', 'database', 'seeders'));

        $this->assertFileContains([
            sprintf('namespace %sModels;', $prefix ? 'Workbench\App\\' : 'App\\'),
            'class User extends Authenticatable',
        ], join_paths($workingPath, 'workbench', 'app', 'Models', 'User.php'));

        $this->assertFileContains([
            sprintf('namespace %sNova;', $prefix ? 'Workbench\App\\' : 'App\\'),
            'abstract class Resource extends NovaResource',
        ], join_paths($workingPath, 'workbench', 'app', 'Nova', 'Resource.php'));

        $this->assertFileContains([
            sprintf('namespace %sNova;', $prefix ? 'Workbench\App\\' : 'App\\'),
            'class User extends Resource',
            sprintf('public static $model = \%sModels\User::class;', $prefix ? 'Workbench\App\\' : 'App\\'),
        ], join_paths($workingPath, 'workbench', 'app', 'Nova', 'User.php'));

        $this->assertFileContains([
            sprintf('namespace %sProviders;', $prefix ? 'Workbench\App\\' : 'App\\'),
            'class NovaServiceProvider extends NovaApplicationServiceProvider',
        ], join_paths($workingPath, 'workbench', 'app', 'Providers', 'NovaServiceProvider.php'));

        $this->assertFileContains([
            sprintf('namespace %sProviders;', $prefix ? 'Workbench\App\\' : 'App\\'),
            'class WorkbenchServiceProvider extends ServiceProvider',
        ], join_paths($workingPath, 'workbench', 'app', 'Providers', 'WorkbenchServiceProvider.php'));

        $this->assertFileContains([
            sprintf('namespace %sFactories;', $prefix ? 'Workbench\Database\\' : 'Database\\'),
            sprintf('use %sModels\User;', $prefix ? 'Workbench\App\\' : 'App\\'),
            'class UserFactory extends Factory',
        ], join_paths($workingPath, 'workbench', 'database', 'factories', 'UserFactory.php'));

        $this->assertFileContains([
            sprintf('namespace %sSeeders;', $prefix ? 'Workbench\Database\\' : 'Database\\'),
            sprintf('use %sFactories\UserFactory;', $prefix ? 'Workbench\Database\\' : 'Database\\'),
            'class DatabaseSeeder extends Seeder',
            'UserFactory::new()->create([',
            "'email' => 'nova@laravel.com',",
            'UserFactory::new()->times(10)->create();',
        ], join_paths($workingPath, 'workbench', 'database', 'seeders', 'DatabaseSeeder.php'));
    }

    /**
     * Assert `workbench:install` command executed with `--no-devtool`.
     */
    protected function assertCommandExecutedWithoutDevTool(bool $prefix = true): void
    {
        $workingPath = static::stubWorkingPath();

        $this->assertDirectoryDoesNotExist(join_paths($workingPath, 'workbench', 'app'));
        $this->assertDirectoryDoesNotExist(join_paths($workingPath, 'workbench', 'database'));
    }

    /**
     * Assert command executed with `workbench:install` or `workbench:devtool --install`.
     */
    protected function assertCommandExecutedWithInstall(bool $prefix = true): void
    {
        $workingPath = static::stubWorkingPath();

        $this->assertFileExists(join_paths($workingPath, 'testbench.yaml'));

        $config = Config::loadFromYaml($workingPath);

        $this->assertSame(default_skeleton_path(), $config['laravel']);
        $this->assertSame([
            $prefix ? WorkbenchDatabaseSeeder::class : DatabaseSeeder::class,
        ], $config->seeders);
        $this->assertSame([
            'package:discover',
            'asset-publish',
            'create-sqlite-db',
            'db:wipe',
            'migrate:refresh',
        ], $config->getWorkbenchAttributes()['build']);
        $this->assertSame([
            'nova-assets',
        ], $config->getWorkbenchAttributes()['assets']);
        $this->assertSame('/nova', $config->getWorkbenchAttributes()['start']);
    }

    /**
     * Assert `workbench:install --basic` or `workbench:devtool --basic --install` command executed.
     */
    protected function assertCommandFailedWithBasicInstall(bool $prefix = true): void
    {
        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Nova Devtool does not support installation with --basic` option');
    }

    /**
     * Assert `workbench:devtool` command executed with `--no-install`
     */
    protected function assertCommandExecutedWithoutInstall(bool $prefix = true): void
    {
        $workingPath = static::stubWorkingPath();
        $environmentFiles = collect(['.env', '.env.example', '.env.dist']);

        $this->assertFileDoesNotExist(join_paths($workingPath, 'testbench.yaml'));

        $environmentFiles->each(function ($env) use ($workingPath) {
            $this->assertFileDoesNotExist(join_paths($workingPath, 'workbench', $env));
        });
    }

    /**
     * Assert from `environmentFileDataProviders`
     */
    protected function assertFromEnvironmentFileDataProviders(?string $answer, bool $createEnvironmentFile): void
    {
        $workingPath = static::stubWorkingPath();

        if (\is_null($answer) || $createEnvironmentFile === false) {
            collect(['.env', '.env.example', '.env.dist'])
                ->each(function ($file) use ($workingPath) {
                    $this->assertFalse(is_file(join_paths($workingPath, 'workbench', $file)));
                });
        } else {
            $this->assertTrue(is_file(join_paths($workingPath, 'workbench', $answer)));
        }
    }

    /**
     * Assert file does contains data.
     *
     * @param  array<int, string>  $contains
     */
    protected function assertFileContains(array $contains, string $file, string $message = ''): void
    {
        $this->assertFileExists($file);

        $haystack = file_get_contents($file);

        foreach ($contains as $needle) {
            $this->assertStringContainsString($needle, $haystack, $message);
        }
    }

    /**
     * `environmentFileDataProviders` data provider.
     */
    public static function environmentFileDataProviders()
    {
        yield ['Skip exporting .env', false];
        yield ['.env', true];
        yield ['.env.example', true];
        yield ['.env.dist', true];
    }

    /**
     * Get the stub working path.
     */
    protected static function stubWorkingPath(): string
    {
        return join_paths(__DIR__, sprintf('%s_stubs', class_basename(static::class)));
    }
}
