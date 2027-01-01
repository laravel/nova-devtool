declare namespace _default {
    function data(): {
        pollingListener: any;
        currentlyPolling: boolean;
    };
    /**
     * Unbind the polling listener before the component is destroyed.
     */
    function beforeUnmount(): void;
    namespace methods {
        function initializePolling(): void;
        /**
         * Toggle polling for new resources.
         */
        function togglePolling(): void;
        /**
         * Pause polling for new resources.
         */
        function stopPolling(): void;
        /**
         * Start polling for new resources.
         */
        function startPolling(): void;
        /**
         * Create the poll that refreshes the resources.
         *
         * An index that loads from an Inertia page prop polls with Inertia's
         * `router.poll()`, which reloads only that prop and pauses while the tab
         * is in the background. Any other index polls its endpoint on an interval
         * that also skips hidden tabs.
         *
         * @returns {{ destroy: () => void }}
         */
        function createPollingListener(): {
            destroy: () => void;
        };
        /**
         * Determine if a poll should refresh the resources now: not while the
         * window is unfocused, a modal is open, resources are selected, the
         * resources are already loading, or more than one page of resources is
         * shown after loading more, which a poll of one page would drop.
         *
         * @returns {boolean}
         */
        function shouldPollResources(): boolean;
        /**
         * Restart polling for the resource.
         */
        function restartPolling(): void;
    }
    namespace computed {
        /**
         * @returns {boolean}
         */
        function initiallyPolling(): boolean;
        /**
         * @returns {number}
         */
        function pollingInterval(): number;
        /**
         * Determine if the polling toggle button should be shown.
         *
         * @returns {boolean}
         */
        function shouldShowPollingToggle(): boolean;
    }
}
export default _default;
