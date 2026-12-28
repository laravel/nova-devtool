/**
 * Define an Inertia page that's loaded on its first visit.
 *
 * @param {() => Promise<import('vue').Component>} loader
 * @returns {LazyPage}
 */
export function lazyPage(loader: () => Promise<import("vue").Component>): LazyPage;
/**
 * Define Inertia pages for the Nova instance that's created next.
 *
 * @param {{[key: string]: LazyPage}} pages
 */
export function definePages(pages: {
    [key: string]: LazyPage;
}): void;
/**
 * Get the pages Nova's optional entries have defined.
 *
 * @returns {{[key: string]: LazyPage}}
 */
export function pagesDefinedByEntries(): {
    [key: string]: LazyPage;
};
/**
 * An Inertia page that's loaded on its first visit.
 */
export class LazyPage {
    /**
     * @param {() => Promise<import('vue').Component>} loader
     */
    constructor(loader: () => Promise<import("vue").Component>);
    /** @private */
    private loader;
    /** @private */
    private promise;
    /**
     * Load the page once. A failed load is tried again on the next visit.
     *
     * @returns {Promise<import('vue').Component>}
     */
    load(): Promise<import("vue").Component>;
}
