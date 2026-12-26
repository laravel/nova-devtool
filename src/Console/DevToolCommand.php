<?php

namespace Laravel\Nova\DevTool\Console;

use Illuminate\Console\Command;
use Illuminate\Console\ConfirmableTrait;
use Illuminate\Contracts\Console\PromptsForMissingInput;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\Actions\Action;
use Laravel\Nova\DevTool\Console\Contracts\ExecutesActions;
use Symfony\Component\Console\Attribute\AsCommand;

use function Laravel\Prompts\select;
use function Orchestra\Testbench\package_path;
use function Orchestra\Testbench\workbench_path;

#[AsCommand(name: 'nova:devtool', description: 'Configure Laravel Nova DevTool')]
class DevToolCommand extends Command implements ExecutesActions, PromptsForMissingInput
{
    use Concerns\InteractsWithProcess;
    use ConfirmableTrait;

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'nova:devtool {action}
        {--vite : Install the Nova Devtool package for Vite}
        {--mix : Install the Nova Devtool package for Laravel Mix}
        {--package-manager= : The package manager used to install NPM packages (npm, pnpm, yarn or bun), detected from the package when omitted}';

    /**
     * The actions, keyed by name.
     *
     * @var array<string, class-string<Action>>
     */
    protected array $actions = [
        'setup' => Actions\SetupWorkbench::class,
        'install' => Actions\InstallNpmDependencies::class,
        'enable-vue-devtool' => Actions\EnableVueDevTool::class,
        'disable-vue-devtool' => Actions\DisableVueDevTool::class,
        'tsconfig' => Actions\InstallTypeScriptConfiguration::class,
        'migrate-to-vite' => Actions\MigrateToVite::class,
    ];

    /**
     * The actions installing NPM packages, which require a supported Node.js version.
     *
     * @var array<int, string>
     */
    protected array $actionsRequiringNode = ['setup', 'install', 'migrate-to-vite'];

    /**
     * Execute the console command.
     */
    public function handle(Filesystem $filesystem, PackageManifest $manifest): int
    {
        if (! $this->confirmToProceed()) {
            return self::FAILURE;
        }

        $action = $this->argument('action');

        if (! isset($this->actions[$action])) {
            throw new InvalidArgumentException(sprintf('Unable to handle [%s] action', $action));
        }

        if (in_array($action, $this->actionsRequiringNode) && ! is_null($error = NodeRuntime::validate())) {
            $this->components->error($error);

            return self::FAILURE;
        }

        return (new $this->actions[$action]($this, $filesystem, $manifest))->handle();
    }

    /**
     * Prompt for missing input arguments using the returned questions.
     *
     * @return array<string, \Closure>
     */
    protected function promptForMissingArgumentsUsing(): array
    {
        return [
            'action' => fn () => select(
                label: 'Which action to be executed?',
                options: array_filter([
                    'setup' => is_dir(workbench_path()) ? null : 'Setup Nova Workbench',
                    'install' => 'Install NPM Dependencies',
                    'enable-vue-devtool' => 'Enable Vue DevTool',
                    'disable-vue-devtool' => 'Disable Vue DevTool',
                    'tsconfig' => is_file(package_path('tsconfig.json')) ? null : 'Install `tsconfig.json` for Nova',
                    'migrate-to-vite' => is_file(package_path('webpack.mix.js')) ? 'Migrate from Laravel Mix to Vite' : null,
                ]),
                default: 'owner'
            ),
        ];
    }
}
