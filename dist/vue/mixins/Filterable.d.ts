declare namespace _default {
    namespace props {
        namespace filtersProp {
            export let type: StringConstructor;
            let _default: any;
            export { _default as default };
        }
    }
    function data(): {
        filterHasLoaded: boolean;
        filterIsActive: boolean;
        filtersAreApplied: boolean;
        trashed: string;
    };
    namespace watch {
        function encodedFilters(newValue: any, oldValue: any): void;
    }
    function created(): void;
    function beforeUnmount(): void;
    namespace methods {
        /**
         * Clear filters and reset the resource table.
         *
         * @param {string|null} lens
         */
        function clearSelectedFilters(lens: string | null): Promise<void>;
        /**
         * Handle a filter state change.
         */
        function filterChanged(): void;
        /**
         * Update the trashed constraint for the resource listing.
         *
         * @param {string} trashedStatus
         */
        function trashedChanged(trashedStatus: string): void;
        /**
         * Set up filters for the current view.
         *
         * @param {string|null} lens
         */
        function initializeFilters(lens: string | null): Promise<void>;
        /**
         * Get the filters from the Inertia page, once its deferred props load.
         *
         * @returns {Promise<object[]|null>} `null` when the page doesn't have them.
         */
        function getFiltersFromInertia(): Promise<object[] | null>;
        /**
         * Initialize the filter state.
         *
         * @param {string|null} lens
         */
        function initializeState(lens: string | null): Promise<void>;
    }
    namespace computed {
        /**
         * Get the Inertia page prop holding the filters, if any. A relationship index that has its resources in the page's
         * `relationships.{viaRelationship}` prop has its filters in `filters.{viaRelationship}`.
         *
         * @returns {string|null}
         */
        function inertiaFiltersProp(): string | null;
        /**
         * Get the name of the filter store holding this index's filter state.
         *
         * @returns {string}
         */
        function filterStore(): string;
        /**
         * Get the name of the filter query string variable.
         *
         * @param {string}
         */
        function filterParameter(): string;
        /**
         * Get the name of the trashed constraint query string variable.
         *
         * @param {string}
         */
        function trashedParameter(): string;
        /**
         * Return the currently encoded filter string from the store.
         *
         * @param {string}
         */
        function encodedFilters(): string;
    }
}
export default _default;
