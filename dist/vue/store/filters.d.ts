import { type Pinia } from 'pinia';
/** A filter of a resource or lens, as the server gives it. */
export interface ResourceFilter {
    class: string;
    currentValue: any;
    options?: any;
    [key: string]: any;
}
interface FilterState {
    filters: ResourceFilter[];
    /** The filters as they were loaded, with their defaults. */
    originalFilters: ResourceFilter[];
}
interface FetchFiltersOptions {
    resourceName: string;
    /** The URI key of the lens, when they're those of a lens. */
    lens?: string | false;
    /** The keys of the filters in the page's layout. */
    order?: string[];
    viaResource?: string | null;
    viaResourceId?: string | number | null;
    viaRelationship?: string | null;
    relationshipType?: string | null;
}
/**
 * Get the filter store with the given name, defining it on first use.
 *
 * Index and lens pages use the store named after the resource's URI key. A
 * relationship index may use its own, named `{resource}:{relationship}`.
 */
export declare function useFilterStore(name: string, pinia?: Pinia): import("pinia").Store<`nova.filters.${string}`, FilterState, {
    /**
     * Determine if there are any filters for the resource.
     */
    hasFilters: (state: {
        filters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
        originalFilters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
    } & import("pinia").PiniaCustomStateProperties<FilterState>) => boolean;
    /**
     * The current unencoded filter value payload
     */
    currentFilters(state: {
        filters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
        originalFilters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
    } & import("pinia").PiniaCustomStateProperties<FilterState>): Record<string, any>[];
    /**
     * Return the current filters encoded to a string.
     */
    currentEncodedFilters(): string;
    /**
     * Determine whether any filters are applied
     */
    filtersAreApplied(): boolean;
    /**
     * Return the number of filters that are non-default
     */
    activeFilterCount(state: {
        filters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
        originalFilters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
    } & import("pinia").PiniaCustomStateProperties<FilterState>): number;
    /**
     * Determine whether a filter is changed from its default to a value the
     * server applies, so the filters can be saved as a lens.
     */
    hasSavableFilters(state: {
        filters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
        originalFilters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
    } & import("pinia").PiniaCustomStateProperties<FilterState>): boolean;
    /**
     * Get a single filter from the list of filters.
     */
    getFilter: (state: {
        filters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
        originalFilters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
    } & import("pinia").PiniaCustomStateProperties<FilterState>) => (filterKey: string) => {
        [x: string]: any;
        class: string;
        currentValue: any;
        options?: any;
    } | undefined;
    getOriginalFilter: (state: {
        filters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
        originalFilters: {
            [x: string]: any;
            class: string;
            currentValue: any;
            options?: any;
        }[];
    } & import("pinia").PiniaCustomStateProperties<FilterState>) => (filterKey: string) => {
        [x: string]: any;
        class: string;
        currentValue: any;
        options?: any;
    } | undefined;
    /**
     * Get the options for a single filter.
     */
    getOptionsForFilter(): (filterKey: string) => any;
    /**
     * Get the current value for a given filter at the provided key.
     */
    filterOptionValue(): (filterKey: string, optionKey: string) => any;
}, {
    /**
     * Fetch the current filters for the given resource name.
     */
    fetchFilters(options: FetchFiltersOptions): Promise<void>;
    /**
     * Use the given filters, such as those of the page, in the order of the page's layout.
     *
     * They're copied, as their values change and the page keeps its props.
     */
    useFilters(filters: ResourceFilter[], order?: string[]): void;
    /**
     * Reset the default filter state to the original filter settings.
     */
    resetFilterState(): Promise<void>;
    /**
     * Initialize the current filter values from the decoded query string.
     */
    initializeCurrentFilterValuesFromQueryString(encodedFilters?: string | null): Promise<void>;
    updateFilterState({ filterClass, value, }: {
        filterClass: string;
        value: any;
    }): void;
    /**
     * Store the mutable filter settings
     */
    storeFilters(data: ResourceFilter[]): void;
    /**
     * Clear the filters for this resource
     */
    clearFilters(): void;
}>;
/**
 * Define the filter store with the given name, if it isn't defined yet.
 */
export declare function defineFilterStore(name: string): void;
/**
 * Forget every defined filter store.
 *
 * @internal For tests.
 */
export declare function forgetFilterStores(): void;
/**
 * Determine if a filter store with the given name is defined.
 */
export declare function hasFilterStore(name: string): boolean;
export {};
