<?php

namespace Laravel\Nova\DevTool\Console;

use Illuminate\Filesystem\Filesystem;

use function Orchestra\Sidekick\Filesystem\join_paths;

enum PackageManager: string
{
    case Npm = 'npm';
    case Pnpm = 'pnpm';
    case Yarn = 'yarn';
    case Bun = 'bun';

    /**
     * The lockfiles written by each package manager, in order of precedence.
     *
     * @var array<string, string>
     */
    public const LOCKFILES = [
        'pnpm-lock.yaml' => 'pnpm',
        'yarn.lock' => 'yarn',
        'bun.lock' => 'bun',
        'bun.lockb' => 'bun',
        'package-lock.json' => 'npm',
    ];

    /**
     * Detect the package manager used in the given directory.
     *
     * Uses the `packageManager` field of `package.json` (Corepack), then the lockfile, then NPM.
     */
    public static function detect(Filesystem $filesystem, string $path): self
    {
        $packageJson = join_paths($path, 'package.json');

        if ($filesystem->isFile($packageJson)) {
            $package = json_decode($filesystem->get($packageJson), true);

            if (is_string($field = $package['packageManager'] ?? null)
                && ! is_null($manager = self::tryFrom(strtolower(explode('@', $field, 2)[0])))) {
                return $manager;
            }
        }

        foreach (self::LOCKFILES as $lockfile => $manager) {
            if ($filesystem->isFile(join_paths($path, $lockfile))) {
                return self::from($manager);
            }
        }

        return self::Npm;
    }

    /**
     * Get the commands that install the given packages as development dependencies.
     *
     * @param  array<int, string>  $packages
     * @return array<int, string>
     */
    public function installDevDependencies(array $packages): array
    {
        $packages = implode(' ', $packages);

        return match ($this) {
            self::Npm => ['npm set progress=false', "npm install --save-dev {$packages}"],
            self::Pnpm => ["pnpm add --save-dev {$packages}"],
            self::Yarn => ["yarn add --dev {$packages}"],
            self::Bun => ["bun add --dev {$packages}"],
        };
    }

    /**
     * Get the command that runs the given `package.json` script.
     */
    public function runScript(string $script): string
    {
        return "{$this->value} run {$script}";
    }

    /**
     * Determine if the package manager installs the required peer dependencies of a package where the component resolves them.
     *
     * The component's own `vite.config.*` or `webpack.mix.js` imports the bundler and its plugins, so they must be resolvable
     * from the component. NPM hoists installed peer dependencies to the component's `node_modules`; Yarn doesn't install
     * them, and pnpm keeps them out of the component's reach, so they're installed explicitly with other package managers.
     */
    public function hoistsPeerDependencies(): bool
    {
        return $this === self::Npm;
    }
}
