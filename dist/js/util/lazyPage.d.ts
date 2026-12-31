import type { Component } from './extensions';
/**
 * An Inertia page that's loaded on its first visit.
 */
export declare class LazyPage<T = Component> {
    private loader;
    private promise;
    constructor(loader: () => Promise<T>);
    /**
     * Load the page once. A failed load is tried again on the next visit.
     */
    load(): Promise<T>;
}
/**
 * Define an Inertia page that's loaded on its first visit.
 */
export declare function lazyPage<T = Component>(loader: () => Promise<T>): LazyPage<T>;
/**
 * Define Inertia pages for the Nova instance that's created next.
 */
export declare function definePages(pages: Record<string, LazyPage>): void;
/**
 * Get the pages Nova's optional entries have defined.
 */
export declare function pagesDefinedByEntries(): Record<string, LazyPage>;
