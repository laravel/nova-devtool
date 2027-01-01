declare namespace _default {
    function data(): {
        perPage: number;
    };
    namespace methods {
        /**
         * Sync the per page values from the query string.
         */
        function initializePerPageFromQueryString(): void;
        /**
         * Update the desired amount of resources per page.
         */
        function perPageChanged(): void;
    }
    namespace computed {
        /**
         * Get the current per page value from the query string.
         *
         * @returns {number}
         */
        function currentPerPage(): number;
    }
}
export default _default;
