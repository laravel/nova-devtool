<?php

namespace Laravel\Nova\DevTool\Console;

use Closure;
use Symfony\Component\Process\ExecutableFinder;
use Symfony\Component\Process\Process;

class NodeRuntime
{
    /**
     * The minimum Node.js version, as required by Vite.
     */
    public const MINIMUM_VERSION = '22.12.0';

    /**
     * The JavaScript runtimes, in order of precedence.
     *
     * Bun runs scripts using Node.js when it's installed, Bun is only used without Node.js.
     *
     * @var array<string, string>
     */
    public const RUNTIMES = [
        'node' => 'Node.js',
        'bun' => 'Bun',
    ];

    /**
     * The callback used to detect the JavaScript runtime.
     *
     * @var (Closure(): (array{runtime: string, version: string}|null))|null
     */
    protected static ?Closure $detectUsingCallback = null;

    /**
     * Detect the JavaScript runtime, and the Node.js version it runs (or is compatible with, for Bun).
     *
     * @return array{runtime: string, version: string}|null
     */
    public static function detect(): ?array
    {
        if (! is_null(static::$detectUsingCallback)) {
            return (static::$detectUsingCallback)();
        }

        $finder = new ExecutableFinder;

        foreach (array_keys(static::RUNTIMES) as $runtime) {
            if (is_null($binary = $finder->find($runtime))) {
                continue;
            }

            $process = new Process([$binary, '--print', 'process.versions.node']);
            $process->run();

            if ($process->isSuccessful() && preg_match('/^v?(\d+\.\d+\.\d+)/', trim($process->getOutput()), $matches) === 1) {
                return ['runtime' => $runtime, 'version' => $matches[1]];
            }
        }

        return null;
    }

    /**
     * Validate the JavaScript runtime, returning the error when it is unsupported.
     */
    public static function validate(): ?string
    {
        $detected = static::detect();

        if (is_null($detected)) {
            return sprintf(
                'Unable to find Node.js: Nova Devtool requires Node.js %s or later (or Bun compatible with it).',
                static::MINIMUM_VERSION,
            );
        }

        if (version_compare($detected['version'], static::MINIMUM_VERSION, '>=')) {
            return null;
        }

        return $detected['runtime'] === 'node'
            ? sprintf('Nova Devtool requires Node.js %s or later, [%s] found.', static::MINIMUM_VERSION, $detected['version'])
            : sprintf(
                'Nova Devtool requires Node.js %s or later, the installed %s is compatible with Node.js [%s].',
                static::MINIMUM_VERSION,
                static::RUNTIMES[$detected['runtime']],
                $detected['version'],
            );
    }

    /**
     * Set the callback used to detect the JavaScript runtime, or `null` to detect it.
     *
     * @param  (Closure(): (array{runtime: string, version: string}|null))|null  $callback
     */
    public static function detectUsing(?Closure $callback): void
    {
        static::$detectUsingCallback = $callback;
    }
}
