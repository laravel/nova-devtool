<?php

namespace Laravel\Nova\DevTool\Console\Generators;

use Illuminate\Console\OutputStyle;
use Illuminate\Console\View\Components\Factory;
use Illuminate\Filesystem\Filesystem;
use Illuminate\Foundation\PackageManifest;
use Illuminate\Support\Arr;
use InvalidArgumentException;
use Laravel\Nova\DevTool\Console\Actions\MigrateToVite;
use Laravel\Nova\DevTool\Console\Contracts\ExecutesActions;
use Laravel\Nova\DevTool\Console\NodeRuntime;
use Orchestra\Sidekick\Console\Concerns\ConfiguresPrompts;
use Orchestra\Sidekick\Env;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\ArrayInput;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\Process\Process;

use function Orchestra\Testbench\package_path;

#[AsCommand(name: 'migrate-to-vite', description: 'Migrate the Laravel Nova component in the current directory from Laravel Mix to Vite')]
class MigrateToViteCommand extends Command implements ExecutesActions
{
    use ConfiguresPrompts;

    /**
     * The filesystem instance.
     */
    protected Filesystem $filesystem;

    /**
     * The input interface implementation.
     */
    protected InputInterface $input;

    /**
     * The output interface implementation.
     */
    protected OutputStyle $output;

    /**
     * Construct a new command.
     */
    public function __construct(?Filesystem $filesystem = null)
    {
        $this->filesystem = $filesystem ?? new Filesystem;

        parent::__construct();
    }

    /**
     * Configure the command.
     */
    #[\Override]
    protected function configure(): void
    {
        $this->addOption('package-manager', null, InputOption::VALUE_REQUIRED, 'The package manager used to install NPM packages (npm, pnpm, yarn or bun), detected from the component when omitted');
    }

    /**
     * Initialize the command.
     */
    #[\Override]
    protected function initialize(InputInterface $input, OutputInterface $output): void
    {
        $this->input = $input;
        $this->output = $output instanceof OutputStyle ? $output : new OutputStyle($input, $output);

        $this->configurePrompts($input, $output);
    }

    /**
     * Execute the command.
     */
    #[\Override]
    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        // The actions resolve the component using `package_path()`, which otherwise resolves to the root Composer
        // package: when installed using cpx, the global installation rather than the component.
        if (! defined('TESTBENCH_WORKING_PATH') && ! Env::has('TESTBENCH_WORKING_PATH')) {
            Env::set('TESTBENCH_WORKING_PATH', (string) getcwd());
        }

        $action = new MigrateToVite(
            $this,
            $this->filesystem,
            new PackageManifest($this->filesystem, package_path(), package_path('bootstrap', 'cache', 'packages.php')),
        );

        $components = new Factory($this->output);

        if (! is_null($error = NodeRuntime::validate())) {
            $components->error($error);

            return self::FAILURE;
        }

        // The component installs the `vite` package from its own Composer dependencies, using `file:vendor/laravel/nova-devtool/vite`.
        if ($this->filesystem->isFile(package_path('webpack.mix.js'))
            && ! $this->filesystem->isFile(package_path('vendor', 'laravel', 'nova-devtool', 'vite', 'package.json'))) {
            $components->error('Unable to find Nova Devtool 1.12 or later in the component: run `composer require --dev laravel/nova-devtool:^1.12` first.');

            return self::FAILURE;
        }

        try {
            return $action->handle();
        } catch (InvalidArgumentException $e) {
            $components->error($e->getMessage());

            return self::FAILURE;
        }
    }

    /** {@inheritDoc} */
    #[\Override]
    public function getOutput()
    {
        return $this->output;
    }

    /** {@inheritDoc} */
    #[\Override]
    public function option($key = null)
    {
        return is_null($key) ? $this->input->getOptions() : $this->input->getOption($key);
    }

    /** {@inheritDoc} */
    #[\Override]
    public function call($command, array $arguments = [])
    {
        $command = $command instanceof Command ? $command : $this->getApplication()?->find($command);

        if (is_null($command)) {
            throw new InvalidArgumentException('Unable to call a command outside of the Nova Devtool console application.');
        }

        return $command->run(new ArrayInput($arguments), $this->output);
    }

    /** {@inheritDoc} */
    #[\Override]
    public function executeCommand(array|string $command, string $path): void
    {
        $process = Process::fromShellCommandline(implode(' && ', Arr::wrap($command)), $path)->setTimeout(null);

        if (Process::isTtySupported()) {
            $process->setTty(true);
        }

        $process->run(function ($type, $line) {
            $this->output->write($line);
        });
    }
}
