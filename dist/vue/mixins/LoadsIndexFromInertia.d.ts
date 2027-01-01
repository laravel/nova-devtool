declare namespace _default {
    namespace props {
        namespace resourceResponseProp {
            export let type: StringConstructor;
            let _default: any;
            export { _default as default };
        }
    }
    function data(): {
        usedInitialResourceResponse: boolean;
        stopWaitingForPageProp: any;
    };
    function beforeUnmount(): void;
    namespace methods {
        /**
         * Get the resources from the Inertia page: use the page's render (or the
         * deferred load that follows it), then reload only this index's prop with
         * its query string parameters. `with` names the page's other props to
         * reload in the same request.
         */
        function getResourcesFromInertia({ with: extraProps }?: {}): Promise<void>;
        /**
         * Build the reload options a poll uses to refresh the resources from the
         * Inertia page: it reloads only this index's prop, without showing the
         * index as loading or clearing anything the user has open.
         *
         * A later load cancels a poll still in flight, so the poll can't replace
         * newer resources with older ones.
         *
         * @returns {object}
         */
        function inertiaPollingOptions(): object;
        /**
         * Show a failed load of the resources from the Inertia page.
         *
         * @param {Error} e
         */
        function handlePageResourceResponseError(e: Error): void;
        /**
         * Get the given page of resources from the Inertia page, to load more.
         *
         * The URL keeps the current page: like the index endpoint, the reload
         * only sends the next one.
         *
         * @param {number} page
         * @returns {Promise<object>}
         */
        function getMoreResourcesFromInertia(page: number): Promise<object>;
        /**
         * Build the reload options Inertia's `<InfiniteScroll>` component loads
         * the next page with: it adds the index's page parameter and merges the
         * page into the loaded resources.
         *
         * A later load of the resources, such as after filtering, cancels a load
         * still in flight, so it can't append resources to the newer ones.
         *
         * @returns {object}
         */
        function infiniteScrollParams(): object;
        /**
         * Apply the resources after loading the next page: the page's scroll
         * prop holds every loaded page.
         *
         * @param {object|null} data
         */
        function applyMoreResources(data: object | null): void;
        /**
         * Wait for a deferred prop of the Inertia page to load.
         *
         * Resolves with `null` when the deferred request finishes without it,
         * such as when the request failed, so the index shows its error.
         *
         * @param {string} prop
         * @returns {Promise<any>}
         */
        function waitForPageProp(prop: string): Promise<any>;
        /**
         * Apply an index response from the Inertia page.
         *
         * @param {object|null} data
         */
        function applyPageResourceResponse(data: object | null): void;
    }
    namespace computed {
        /**
         * Get the names of the columns in the page's layout, in their order. A detail page has those of its relationship
         * indexes with its panels.
         *
         * @returns {string[]|undefined}
         */
        function layoutColumns(): string[] | undefined;
        /**
         * Get the Inertia page prop holding this index's resources, if any.
         */
        function inertiaResourceResponseProp(): any;
        /**
         * Get the Inertia scroll prop holding this index's resources, if any.
         *
         * With "load-more" or "infinite-scroll" pagination, the page sends the
         * resources as a scroll prop, and Inertia's `<InfiniteScroll>` component
         * loads the next page into it. A deferred prop has no scroll metadata
         * until it loads.
         *
         * @returns {string|null}
         */
        function infiniteScrollProp(): string | null;
        /**
         * Get this index's prefixed query string parameters, as the page's URL
         * holds them: the server builds the index's Inertia prop from them.
         */
        function resourceQueryStringParameters(): {
            [x: number]: any;
        };
    }
}
export default _default;
