import type { RelatableResource } from '../../js/types/resource';
export interface ResourceSearchOptions {
    /** Get the resources for a search, and set `availableResources`. */
    fetchResources: (search: string) => unknown;
    /** Called with the ID of the resource that was selected, or `null` when the selection was cleared. */
    onChange?: (resourceId: string | number | null) => void;
    /** Also search without a term, which may get a lot of resources. */
    searchesWithoutTerm?: boolean;
}
/**
 * Search for a resource to select, as the `PerformsSearches` and `TogglesTrashed` mixins do. Call it in `setup()`.
 */
export declare function useResourceSearch({ fetchResources, onChange, searchesWithoutTerm, }: ResourceSearchOptions): {
    search: import("vue").Ref<string, string>;
    selectedResourceId: import("vue").Ref<string | number | null, string | number | null>;
    availableResources: import("vue").Ref<{
        [x: string]: unknown;
        value?: string | number | undefined;
        display?: string | undefined;
        subtitle?: string | undefined;
        avatar?: string | undefined;
    }[], RelatableResource[] | {
        [x: string]: unknown;
        value?: string | number | undefined;
        display?: string | undefined;
        subtitle?: string | undefined;
        avatar?: string | undefined;
    }[]>;
    withTrashed: import("vue").Ref<boolean, boolean>;
    performSearch: (term: string) => void;
    selectResource: (resource?: RelatableResource | null) => void;
    handleSearchCleared: () => void;
    clearSelection: () => void;
    toggleWithTrashed: () => void;
};
