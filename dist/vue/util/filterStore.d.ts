/**
 * Get the name of the filter store holding an index's filter state.
 *
 * Index and lens pages use the resource's store, defined at boot under the
 * resource's URI key. A relationship index uses its own store when the detail
 * page defined one for it (see `registerRelationshipFilterStores()`), so two
 * relationship indexes of the same resource don't share their filters.
 */
export declare function filterStoreName(resourceName: string, viaRelationship?: string | null): string;
/**
 * Define a filter store for each relationship index of a detail page's
 * panels, before the indexes render and pick their store.
 */
export declare function registerRelationshipFilterStores(panels: {
    fields?: any[];
}[] | null | undefined): void;
