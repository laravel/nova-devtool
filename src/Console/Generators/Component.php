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
     * @param  non-empty-array<int, 'vue'|'react'>  $themes  The themes of Nova that the component is for.
     */
    public function __construct(
        public readonly string $package,
        public readonly string $name,
        public readonly string $class,
        public readonly string $title,
        public readonly string $namespace,
        public readonly string $path,
        public readonly string $bundler,
        public readonly array $themes = ['vue'],
    ) {
        //
    }

    /**
     * Determine whether the component is for the given theme.
     */
    public function supports(string $theme): bool
    {
        return in_array($theme, $this->themes, true);
    }

    /**
     * Get the directory that the assets for the given theme are compiled to, relative to the component.
     *
     * A component for more than one theme has a directory for each.
     */
    public function outputDirectory(string $theme): string
    {
        return count($this->themes) > 1 ? "dist/{$theme}" : 'dist';
    }
}
