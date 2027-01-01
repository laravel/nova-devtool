declare namespace _default {
    namespace methods {
        /**
         * Select the previous page.
         */
        function selectPreviousPage(): void;
        /**
         * Select the next page.
         */
        function selectNextPage(): void;
    }
    namespace computed {
        /**
         * Get the current page from the query string.
         *
         * @returns {number}
         */
        function currentPage(): number;
    }
}
export default _default;
