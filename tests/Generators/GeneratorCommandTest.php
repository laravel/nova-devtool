<?php

namespace Tests\Generators;

use Illuminate\Filesystem\Filesystem;
use Laravel\Nova\DevTool\Console\Generators\Application;
use Laravel\Nova\DevTool\Console\NodeRuntime;
use Laravel\Prompts\Key;
use Laravel\Prompts\Prompt;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\Attributes\TestWith;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Console\Exception\InvalidOptionException;
use Symfony\Component\Console\Tester\CommandTester;

use function Orchestra\Sidekick\Filesystem\join_paths;

class GeneratorCommandTest extends TestCase
{
    /**
     * The directory the components are generated in.
     */
    protected string $workingPath;

    /**
     * The working directory before the test.
     */
    protected string $originalWorkingPath;

    /** {@inheritDoc} */
    #[\Override]
    protected function setUp(): void
    {
        parent::setUp();

        $this->originalWorkingPath = (string) getcwd();
        $this->workingPath = join_paths(sys_get_temp_dir(), 'nova-devtool-generators-'.bin2hex(random_bytes(4)));

        (new Filesystem)->ensureDirectoryExists($this->workingPath);

        chdir($this->workingPath);

        // The commands are tested independently of the installed Node.js version.
        NodeRuntime::detectUsing(static fn () => ['runtime' => 'node', 'version' => NodeRuntime::MINIMUM_VERSION]);
    }

    /** {@inheritDoc} */
    #[\Override]
    protected function tearDown(): void
    {
        NodeRuntime::detectUsing(null);

        chdir($this->originalWorkingPath);

        (new Filesystem)->deleteDirectory($this->workingPath);

        parent::tearDown();
    }

    /**
     * @return iterable<string, array{0: string, 1: array<int, string>, 2: string}>
     */
    public static function componentTypes(): iterable
    {
        yield 'tool' => ['tool', [
            'resources/css/tool.css',
            'resources/js/components/.gitkeep',
            'resources/js/pages/Tool.vue',
            'resources/js/tool.js',
            'routes/api.php',
            'routes/inertia.php',
            'src/Http/Middleware/Authorize.php',
            'src/PriceTracker.php',
            'src/ToolServiceProvider.php',
        ], 'src/PriceTracker.php'];

        yield 'plugin' => ['plugin', [
            'resources/css/plugin.css',
            'resources/js/components/.gitkeep',
            'resources/js/pages/Plugin.vue',
            'resources/js/plugin.js',
            'routes/api.php',
            'routes/inertia.php',
            'src/PluginServiceProvider.php',
            'src/PriceTracker.php',
        ], 'src/PriceTracker.php'];

        yield 'resource-tool' => ['resource-tool', [
            'resources/css/tool.css',
            'resources/js/components/Tool.vue',
            'resources/js/tool.js',
            'routes/api.php',
            'src/PriceTracker.php',
            'src/ToolServiceProvider.php',
        ], 'src/ToolServiceProvider.php'];

        yield 'field' => ['field', [
            'resources/css/field.css',
            'resources/js/components/DetailField.vue',
            'resources/js/components/FormField.vue',
            'resources/js/components/IndexField.vue',
            'resources/js/components/PreviewField.vue',
            'resources/js/field.js',
            'src/FieldServiceProvider.php',
            'src/PriceTracker.php',
        ], 'src/FieldServiceProvider.php'];

        yield 'filter' => ['filter', [
            'resources/css/filter.css',
            'resources/js/components/Filter.vue',
            'resources/js/filter.js',
            'src/FilterServiceProvider.php',
            'src/PriceTracker.php',
        ], 'src/FilterServiceProvider.php'];

        yield 'card' => ['card', [
            'resources/css/card.css',
            'resources/js/card.js',
            'resources/js/components/Card.vue',
            'routes/api.php',
            'src/CardServiceProvider.php',
            'src/PriceTracker.php',
        ], 'src/CardServiceProvider.php'];

        yield 'asset' => ['asset', [
            'resources/css/asset.css',
            'resources/js/asset.js',
            'src/AssetServiceProvider.php',
        ], 'src/AssetServiceProvider.php'];
    }

    #[Test]
    #[DataProvider('componentTypes')]
    public function it_generates_a_component_compiled_using_vite(string $type, array $files, string $registersAssets)
    {
        $tester = $this->command("component:{$type}");

        $tester->execute(['name' => 'acme/price-tracker'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();
        $this->assertStringContainsString('cd price-tracker', $tester->getDisplay());
        $this->assertStringContainsString('npm install', $tester->getDisplay());

        $path = join_paths($this->workingPath, 'price-tracker');

        $this->assertSame(
            [...['.gitignore', 'composer.json', 'package.json', 'postcss.config.js'], ...$files, 'vite.config.mjs'],
            $this->files($path),
        );

        $this->assertNoPlaceholdersIn($path);

        $composer = json_decode(file_get_contents(join_paths($path, 'composer.json')), true);

        $this->assertSame('acme/price-tracker', $composer['name']);
        $this->assertSame(['Acme\\PriceTracker\\' => 'src/'], $composer['autoload']['psr-4']);
        $this->assertStringStartsWith('Acme\\PriceTracker\\', $composer['extra']['laravel']['providers'][0]);
        $this->assertFileExists(join_paths($path, 'src', class_basename($composer['extra']['laravel']['providers'][0]).'.php'));
        $this->assertArrayHasKey('laravel/nova-devtool', $composer['require-dev']);
        $this->assertSame('^2.0', $composer['require-dev']['laravel/nova-devtool']);
        $this->assertSame('^6.0', $composer['require-dev']['laravel/nova']);

        $package = json_decode(file_get_contents(join_paths($path, 'package.json')), true);

        $this->assertSame('vite build', $package['scripts']['build']);
        $this->assertSame('file:vendor/laravel/nova-devtool/vite', $package['devDependencies']['laravel-nova-devtool']);
        $this->assertArrayHasKey('vite', $package['devDependencies']);
        $this->assertArrayHasKey('@vitejs/plugin-vue', $package['devDependencies']);
        $this->assertArrayNotHasKey('laravel-mix', $package['devDependencies']);
        $this->assertSame($type === 'filter', isset($package['devDependencies']['es-toolkit']));
        $this->assertStringContainsString("Nova::vite('price-tracker', __DIR__.'/../dist');", file_get_contents(join_paths($path, $registersAssets)));

        $entrypoint = $type === 'resource-tool' ? 'tool' : $type;

        $this->assertStringContainsString("input: 'resources/js/{$entrypoint}.js',", file_get_contents(join_paths($path, 'vite.config.mjs')));
        $this->assertStringStartsWith("import '../css/{$entrypoint}.css'\n", file_get_contents(join_paths($path, 'resources', 'js', "{$entrypoint}.js")));
        $this->assertStringContainsString('/dist/hot', file_get_contents(join_paths($path, '.gitignore')));

        $this->assertValidPhp($path);
    }

    #[Test]
    #[TestWith(['card', 'src/CardServiceProvider.php'])]
    #[TestWith(['resource-tool', 'src/ToolServiceProvider.php'])]
    #[TestWith(['plugin', 'src/PriceTracker.php'])]
    #[TestWith(['tool', 'src/ToolServiceProvider.php', "\n            ->middleware(Authorize::class)"])]
    public function it_registers_the_api_routes_with_the_router_of_nova(string $type, string $registersRoutes, string $middleware = '')
    {
        $tester = $this->command("component:{$type}");

        $tester->execute(['name' => 'acme/price-tracker'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();

        $this->assertStringContainsString(
            "Nova::router()\n            ->api('price-tracker'){$middleware}\n            ->group(__DIR__.'/../routes/api.php');",
            file_get_contents(join_paths($this->workingPath, 'price-tracker', $registersRoutes))
        );
    }

    /**
     * @return iterable<string, array{0: string, 1: string, 2: array<string, array<int, string>>}>
     */
    public static function conflictingClassNames(): iterable
    {
        yield 'card named card' => ['card', 'acme/card', [
            'src/Card.php' => ['use Laravel\\Nova\\Card as NovaCard;', 'class Card extends NovaCard'],
        ]];

        yield 'field named field' => ['field', 'acme/field', [
            'src/Field.php' => ['use Laravel\\Nova\\Fields\\Field as NovaField;', 'class Field extends NovaField'],
        ]];

        yield 'filter named filter' => ['filter', 'acme/filter', [
            'src/Filter.php' => ['use Laravel\\Nova\\Filters\\Filter as NovaFilter;', 'class Filter extends NovaFilter'],
        ]];

        yield 'resource tool named resource-tool' => ['resource-tool', 'acme/resource-tool', [
            'src/ResourceTool.php' => ['use Laravel\\Nova\\ResourceTool as NovaResourceTool;', 'class ResourceTool extends NovaResourceTool'],
        ]];

        yield 'plugin named plugin' => ['plugin', 'acme/plugin', [
            'src/Plugin.php' => ['use Laravel\\Nova\\Plugin as NovaPlugin;', 'class Plugin extends NovaPlugin'],
            'src/PluginServiceProvider.php' => ['Nova::uses(Plugin::make());'],
        ]];

        yield 'plugin named plugin-engine' => ['plugin', 'acme/plugin-engine', [
            'src/PluginEngine.php' => [
                'use Laravel\\Nova\\PluginEngine as NovaPluginEngine;',
                'class PluginEngine extends Plugin',
                'public function register(NovaPluginEngine $engine): void',
            ],
        ]];

        yield 'tool named tool' => ['tool', 'acme/tool', [
            'src/Tool.php' => ['use Laravel\\Nova\\Tool as NovaTool;', 'class Tool extends NovaTool'],
            'src/Http/Middleware/Authorize.php' => [
                'use Laravel\\Nova\\Tool as NovaTool;',
                'use Acme\\Tool\\Tool;',
                'public function matchesTool(NovaTool $tool): bool',
                'return $tool instanceof Tool;',
            ],
        ]];

        yield 'tool named nova' => ['tool', 'acme/nova', [
            'src/Nova.php' => [
                'use Laravel\\Nova\\Nova as LaravelNova;',
                "LaravelNova::vite('nova', __DIR__.'/../dist');",
                "MenuSection::make('Nova')",
            ],
            'src/Http/Middleware/Authorize.php' => [
                'use Laravel\\Nova\\Nova as LaravelNova;',
                'collect(LaravelNova::registeredTools())',
                'return $tool instanceof Nova;',
            ],
        ]];

        yield 'tool named authorize' => ['tool', 'acme/authorize', [
            'src/Http/Middleware/Authorize.php' => [
                'use Acme\\Authorize\\Authorize as AuthorizeTool;',
                'class Authorize',
                'return $tool instanceof AuthorizeTool;',
            ],
        ]];

        yield 'tool named response' => ['tool', 'acme/response', [
            'src/Http/Middleware/Authorize.php' => [
                'use Symfony\\Component\\HttpFoundation\\Response as SymfonyResponse;',
                'public function handle(Request $request, Closure $next): SymfonyResponse',
                '(\\Symfony\\Component\\HttpFoundation\\Response)',
            ],
        ]];

        yield 'tool named closure' => ['tool', 'acme/closure', [
            'src/Http/Middleware/Authorize.php' => ['use Closure as PhpClosure;', 'PhpClosure $next'],
        ]];
    }

    #[Test]
    #[DataProvider('conflictingClassNames')]
    public function it_aliases_imports_conflicting_with_the_class_name(string $type, string $name, array $expectations)
    {
        $tester = $this->command("component:{$type}");

        $tester->execute(['name' => $name, '--path' => 'component'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();

        $path = join_paths($this->workingPath, 'component');

        foreach ($expectations as $file => $contents) {
            foreach ($contents as $content) {
                $this->assertStringContainsString($content, file_get_contents(join_paths($path, $file)), $file);
            }
        }

        $this->assertValidPhp($path);
    }

    #[Test]
    public function it_does_not_alias_imports_without_conflicts()
    {
        $this->command('component:tool')->execute(['name' => 'acme/price-tracker'], ['interactive' => false]);

        foreach ($this->files($path = join_paths($this->workingPath, 'price-tracker')) as $file) {
            $this->assertStringNotContainsString(' as ', file_get_contents(join_paths($path, $file)), $file);
        }
    }

    #[Test]
    public function it_derives_the_class_name_from_a_name_containing_dots()
    {
        $tester = $this->command('component:card');

        $tester->execute(['name' => 'acme.inc/sales.chart'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();

        $path = join_paths($this->workingPath, 'sales.chart');

        $this->assertStringContainsString('namespace AcmeInc\\SalesChart;', file_get_contents(join_paths($path, 'src', 'SalesChart.php')));
        $this->assertValidPhp($path);
    }

    #[Test]
    public function it_generates_a_field_with_the_methods_nova_requires()
    {
        $tester = $this->command('component:field');

        $tester->execute(['name' => 'acme/price-tracker'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();

        $field = file_get_contents(join_paths($this->workingPath, 'price-tracker', 'src', 'PriceTracker.php'));

        $this->assertStringContainsString("public function component(): string\n    {\n        return 'price-tracker';", $field);
        $this->assertStringContainsString("public function schemaType(): string\n    {\n        return 'custom';", $field);
        $this->assertStringNotContainsString('$component', $field);
    }

    #[Test]
    public function it_generates_a_filter_that_names_its_component()
    {
        $tester = $this->command('component:filter');

        $tester->execute(['name' => 'acme/price-range'], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();

        $filter = file_get_contents(join_paths($this->workingPath, 'price-range', 'src', 'PriceRange.php'));

        $this->assertStringContainsString("public function component(): string\n    {\n        return 'price-range';", $filter);
        $this->assertStringNotContainsString('$component', $filter);
    }

    #[Test]
    public function it_generates_a_component_compiled_using_laravel_mix()
    {
        $tester = $this->command('component:field');

        $tester->execute(['name' => 'acme/color-picker', '--mix' => true], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();

        $path = join_paths($this->workingPath, 'color-picker');

        $this->assertFileDoesNotExist(join_paths($path, 'vite.config.mjs'));
        $this->assertNoPlaceholdersIn($path);

        $mix = file_get_contents(join_paths($path, 'webpack.mix.js'));

        $this->assertStringContainsString(".js('resources/js/field.js', 'js')", $mix);
        $this->assertStringContainsString(".css('resources/css/field.css', 'css')", $mix);
        $this->assertStringContainsString(".nova('acme/color-picker')", $mix);

        $package = json_decode(file_get_contents(join_paths($path, 'package.json')), true);

        $this->assertSame('mix --production', $package['scripts']['production']);
        $this->assertSame('file:vendor/laravel/nova-devtool/mix', $package['devDependencies']['laravel-nova-devtool']);
        $this->assertArrayHasKey('laravel-mix', $package['devDependencies']);
        $this->assertArrayNotHasKey('vite', $package['devDependencies']);
        $this->assertStringContainsString(
            "Nova::mix('color-picker', __DIR__.'/../dist/mix-manifest.json');",
            file_get_contents(join_paths($path, 'src', 'FieldServiceProvider.php'))
        );
        $this->assertStringStartsWith('import IndexField', file_get_contents(join_paths($path, 'resources', 'js', 'field.js')));

        // Vue's own mustache syntax is kept as it is.
        $this->assertStringContainsString('{{ fieldValue }}', file_get_contents(join_paths($path, 'resources', 'js', 'components', 'IndexField.vue')));
    }

    #[Test]
    public function it_does_not_offer_a_choice_of_bundler_for_a_plugin()
    {
        $definition = (new Application)->find('component:plugin')->getDefinition();

        $this->assertFalse($definition->hasOption('mix'));
        $this->assertFalse($definition->hasOption('vite'));

        $tester = $this->command('component:plugin');

        $this->expectException(InvalidOptionException::class);

        $tester->execute(['name' => 'acme/price-tracker', '--mix' => true], ['interactive' => false]);
    }

    #[Test]
    public function it_generates_a_component_in_the_given_path_and_namespace()
    {
        $tester = $this->command('component:tool');

        $tester->execute([
            'name' => 'acme/price-tracker',
            '--path' => 'packages/../nova/price-tracker',
            '--namespace' => '\\Acme\\Nova\\PriceTracker\\',
        ], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();
        $this->assertStringContainsString('cd nova/price-tracker', $tester->getDisplay());

        $path = join_paths($this->workingPath, 'nova', 'price-tracker');

        $this->assertDirectoryDoesNotExist(join_paths($this->workingPath, 'packages'));
        $this->assertSame(
            ['Acme\\Nova\\PriceTracker\\' => 'src/'],
            json_decode(file_get_contents(join_paths($path, 'composer.json')), true)['autoload']['psr-4']
        );
        $this->assertStringContainsString('namespace Acme\\Nova\\PriceTracker;', file_get_contents(join_paths($path, 'src', 'PriceTracker.php')));
        $this->assertStringContainsString('use Acme\\Nova\\PriceTracker\\PriceTracker;', file_get_contents(join_paths($path, 'src', 'Http', 'Middleware', 'Authorize.php')));
    }

    #[Test]
    public function it_prompts_for_the_missing_name_and_path()
    {
        // The path defaults to the component's name in the current directory.
        Prompt::fake([...str_split('acme/stats'), Key::ENTER, Key::ENTER]);

        $tester = $this->command('component:card');

        $tester->execute([], ['interactive' => true]);

        $tester->assertCommandIsSuccessful();
        $this->assertFileExists(join_paths($this->workingPath, 'stats', 'src', 'Stats.php'));
    }

    #[Test]
    public function it_refuses_to_generate_a_component_in_a_directory_that_is_not_empty()
    {
        (new Filesystem)->put(join_paths($this->workingPath, 'README.md'), 'Hello');

        $tester = $this->command('component:tool');

        $tester->execute(['name' => 'acme/price-tracker', '--path' => '.'], ['interactive' => false]);

        $this->assertSame(1, $tester->getStatusCode());
        $this->assertStringContainsString('is not empty, use the `--force` option', $tester->getDisplay());
        $this->assertFileDoesNotExist(join_paths($this->workingPath, 'composer.json'));

        $tester->execute(['name' => 'acme/price-tracker', '--path' => '.', '--force' => true], ['interactive' => false]);

        $tester->assertCommandIsSuccessful();
        $this->assertFileExists(join_paths($this->workingPath, 'composer.json'));
        $this->assertStringNotContainsString('cd ', $tester->getDisplay());
    }

    /**
     * @return iterable<string, array{0: array<string, mixed>, 1: string, 2?: string}>
     */
    public static function invalidInput(): iterable
    {
        yield 'name without vendor' => [['name' => 'price-tracker'], 'lowercase Composer package name in `vendor/name` format'];
        yield 'uppercase name' => [['name' => 'Acme/PriceTracker'], 'lowercase Composer package name in `vendor/name` format'];
        yield 'invalid namespace' => [['name' => 'acme/price-tracker', '--namespace' => 'Acme\\1Tracker'], 'is not a valid PHP namespace'];
        yield 'reserved keyword' => [['name' => 'acme/list'], 'The [acme/list] package name gives the [List] class name, which PHP doesn\'t allow'];
        yield 'reserved type name' => [['name' => 'acme/int'], 'gives the [Int] class name, which PHP doesn\'t allow'];
        yield 'name starting with a digit' => [['name' => 'acme/3d-viewer'], 'gives the [3dViewer] class name, which PHP doesn\'t allow'];
        yield 'service provider name' => [['name' => 'acme/tool-service-provider'], 'gives the [ToolServiceProvider] class name, which is the tool\'s service provider'];
        yield 'plugin service provider name' => [['name' => 'acme/plugin-service-provider'], 'gives the [PluginServiceProvider] class name, which is the plugin\'s service provider', 'plugin'];
        yield 'both bundlers' => [['name' => 'acme/price-tracker', '--vite' => true, '--mix' => true], 'cannot be used together'];
    }

    #[Test]
    #[DataProvider('invalidInput')]
    public function it_fails_with_invalid_input(array $input, string $error, string $type = 'tool')
    {
        $tester = $this->command("component:{$type}");

        $tester->execute($input, ['interactive' => false]);

        $this->assertSame(1, $tester->getStatusCode());
        $this->assertStringContainsString($error, preg_replace('/\s+/', ' ', $tester->getDisplay()));
        $this->assertSame([], $this->files($this->workingPath));
    }

    #[Test]
    public function it_requires_a_supported_node_version()
    {
        NodeRuntime::detectUsing(static fn () => ['runtime' => 'node', 'version' => '20.19.4']);

        $tester = $this->command('component:tool');

        $tester->execute(['name' => 'acme/price-tracker'], ['interactive' => false]);

        $this->assertSame(1, $tester->getStatusCode());
        $this->assertStringContainsString('Nova Devtool requires Node.js 22.12.0 or later, [20.19.4] found.', $tester->getDisplay());
        $this->assertSame([], $this->files($this->workingPath));
    }

    /**
     * Get a command tester for the given command.
     */
    protected function command(string $name): CommandTester
    {
        return new CommandTester((new Application)->find($name));
    }

    /**
     * Get the files in the given directory, relative to it.
     *
     * @return array<int, string>
     */
    protected function files(string $path): array
    {
        $files = array_map(
            static fn ($file) => str_replace(DIRECTORY_SEPARATOR, '/', $file->getRelativePathname()),
            (new Filesystem)->allFiles($path, true),
        );

        sort($files);

        return $files;
    }

    /**
     * Assert that the PHP files in the given directory compile.
     */
    protected function assertValidPhp(string $path): void
    {
        foreach ($this->files($path) as $file) {
            if (str_ends_with($file, '.php')) {
                exec(sprintf('%s -l %s 2>&1', escapeshellarg(PHP_BINARY), escapeshellarg(join_paths($path, $file))), $output, $exitCode);

                $this->assertSame(0, $exitCode, implode(PHP_EOL, $output));
            }
        }
    }

    /**
     * Assert that no stub placeholder is left in the given directory.
     */
    protected function assertNoPlaceholdersIn(string $path): void
    {
        foreach ((new Filesystem)->allFiles($path, true) as $file) {
            $this->assertDoesNotMatchRegularExpression(
                '/\{\{ (package|component|class|title|namespace|escapedNamespace|type|provider|entry|nova|assets|input) \}\}/',
                $file->getContents(),
                $file->getRelativePathname(),
            );
        }
    }
}
