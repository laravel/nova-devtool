declare namespace _default {
    function data(): {
        search: string;
        selectedResourceId: any;
        availableResources: any[];
    };
    namespace methods {
        /**
         * Set the currently selected resource.
         *
         * @param {object} resource
         */
        function selectResource(resource: object): void;
        /**
         * Handle the search box being cleared.
         */
        function handleSearchCleared(): void;
        /**
         * Clear the selected resource and availableResources
         */
        function clearSelection(): void;
        /**
         * Perform a search to get the relatable resources.
         *
         * @param {string} search
         */
        function performSearch(search: string): void;
        let searchDebouncer: import("es-toolkit").DebouncedFunction<(callback: any) => any>;
    }
}
export default _default;
