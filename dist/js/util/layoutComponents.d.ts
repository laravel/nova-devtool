import type { Component } from './extensions';
/**
 * Define components that Nova's layout mounts once, next to the page. The entries run before Nova is created.
 */
export declare function defineLayoutComponents(components: Record<string, Component>): void;
/**
 * Get the layout components Nova's optional entries have defined.
 */
export declare function layoutComponentsDefinedByEntries(): Record<string, Component>;
