declare namespace _default {
    namespace methods {
        /**
         * Open the delete menu modal.
         */
        function openDeleteModal(): void;
        /**
         * Delete the given resources.
         *
         * @param {int[]|string[]} resources
         * @param {Function|null} [callback=null]
         */
        function deleteResources(resources: int[] | string[], callback?: Function | null): Promise<void>;
        /**
         * Delete the selected resources.
         */
        function deleteSelectedResources(): void;
        /**
         * Delete all of the matching resources.
         */
        function deleteAllMatchingResources(): Promise<void>;
        /**
         * Detach the given resources.
         */
        function detachResources(resources: any): Promise<void>;
        /**
         * Detach all of the matching resources.
         */
        function detachAllMatchingResources(): Promise<void>;
        /**
         * Force delete the given resources.
         */
        function forceDeleteResources(resources: any, callback?: any): Promise<void>;
        /**
         * Force delete the selected resources.
         */
        function forceDeleteSelectedResources(): void;
        /**
         * Force delete all of the matching resources.
         */
        function forceDeleteAllMatchingResources(): Promise<void>;
        /**
         * Restore the given resources.
         */
        function restoreResources(resources: any, callback?: any): Promise<void>;
        /**
         * Restore the selected resources.
         */
        function restoreSelectedResources(): void;
        /**
         * Restore all of the matching resources.
         */
        function restoreAllMatchingResources(): Promise<void>;
        /**
         * Update the listed resources at once, before the request that changes them returns.
         *
         * The listing is still reloaded afterwards, which brings back the server's state.
         * Returns the request's rejection handler: it restores the listing and rethrows.
         *
         * @param {Array<object>} resources
         * @param {(resource: object) => object|null} update Returns the updated row, or `null` to remove it.
         * @returns {(error: any) => never}
         */
        function updateResourcesOptimistically(resources: Array<object>, update: (resource: object) => object | null): (error: any) => never;
    }
    namespace computed {
        /**
         * Get the delete all matching resources endpoint.
         */
        function deleteAllMatchingResourcesEndpoint(): string;
        /**
         * Get the force delete all of the matching resources endpoint.
         */
        function forceDeleteSelectedResourcesEndpoint(): string;
        /**
         * Get the restore all of the matching resources endpoint.
         */
        function restoreAllMatchingResourcesEndpoint(): string;
        /**
         * Get the query string for a deletable resource request.
         */
        function deletableQueryString(): {
            search: any;
            filters: any;
            trashed: any;
            viaResource: any;
            viaResourceId: any;
            viaRelationship: any;
        };
    }
}
export default _default;
