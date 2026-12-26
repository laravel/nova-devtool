<?php

namespace Laravel\Nova\DevTool\Console\Actions;

use Illuminate\Support\Str;

use function Laravel\Prompts\multiselect;
use function Orchestra\Sidekick\Filesystem\join_paths;
use function Orchestra\Testbench\default_skeleton_path;
use function Orchestra\Testbench\package_path;

class InstallNpmDependencies extends Action
{
    /**
     * Install NPM dependencies.
     */
    public function handle(): int
    {
        $novaTailwindConfigFile = join_paths($this->manifest->vendorPath, 'laravel', 'nova', 'tailwind.config.js');

        if (str_starts_with($novaTailwindConfigFile, default_skeleton_path())) {
            $novaTailwindConfigFile = './'.ltrim(Str::after($novaTailwindConfigFile, default_skeleton_path()), DIRECTORY_SEPARATOR);
        } elseif (str_starts_with($novaTailwindConfigFile, package_path())) {
            $novaTailwindConfigFile = './'.ltrim(Str::after($novaTailwindConfigFile, package_path()), DIRECTORY_SEPARATOR);
        }

        $dependencies = multiselect(
            label: 'Dependencies to install?',
            options: [
                '@inertiajs/vue3',
                'axios',
                'es-toolkit',
                'tailwindcss',
                'vue',
                'vuex',
            ],
            default: [],
        );

        if (empty($dependencies)) {
            $this->components->info('Nothing to install');

            return self::SUCCESS;
        }

        (new InstallNovaDevtoolPackage($this->command, $this->filesystem, $this->manifest))->handle();

        $this->installDevDependencies($dependencies);

        if (in_array('tailwindcss', $dependencies)) {
            $this->installDevDependencies(['@tailwindcss/container-queries', '@tailwindcss/typography']);

            $this->filesystem->copy(join_paths(__DIR__, '..', 'stubs', 'postcss.config.js'), package_path('postcss.config.js'));
            $this->filesystem->copy(join_paths(__DIR__, '..', 'stubs', 'tailwind.config.js'), package_path('tailwind.config.js'));
            $this->filesystem->replaceInFile([
                '{{novaTailwindConfigFile}}',
            ], [
                str_replace(DIRECTORY_SEPARATOR, '/', $novaTailwindConfigFile),
            ], package_path('tailwind.config.js'));
        }

        return (new InstallTypeScriptConfiguration($this->command, $this->filesystem, $this->manifest, confirmation: true))->handle();
    }
}
