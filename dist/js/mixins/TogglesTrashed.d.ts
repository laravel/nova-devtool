declare namespace _default {
    function data(): {
        withTrashed: boolean;
    };
    namespace methods {
        /**
         * Toggle the trashed state of the search
         */
        function toggleWithTrashed(): void;
        /**
         * Enable searching for trashed resources
         */
        function enableWithTrashed(): void;
        /**
         * Disable searching for trashed resources
         */
        function disableWithTrashed(): void;
    }
}
export default _default;
