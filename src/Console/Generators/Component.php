<?php

namespace Laravel\Nova\DevTool\Console\Generators;

/**
 * @internal
 */
final class Component
{
    /**
     * Construct a new component definition.
     *
     * @param  'vite'|'mix'  $bundler
     */
    public function __construct(
        public readonly string $package,
        public readonly string $name,
        public readonly string $class,
        public readonly string $title,
        public readonly string $namespace,
        public readonly string $path,
        public readonly string $bundler,
    ) {
        //
    }
}
