/**
 * Get the filter store with the given name, defining it on first use.
 *
 * Index and lens pages use the store named after the resource's URI key. A
 * relationship index may use its own, named `{resource}:{relationship}`.
 *
 * @param {string} name
 * @param {import('pinia').Pinia} [pinia]
 */
export function useFilterStore(name: string, pinia?: import("pinia").Pinia): any;
/**
 * Define the filter store with the given name, if it isn't defined yet.
 *
 * @param {string} name
 */
export function defineFilterStore(name: string): void;
/**
 * Forget every defined filter store.
 *
 * @internal For tests.
 */
export function forgetFilterStores(): void;
/**
 * Determine if a filter store with the given name is defined.
 *
 * @param {string} name
 * @returns {boolean}
 */
export function hasFilterStore(name: string): boolean;
