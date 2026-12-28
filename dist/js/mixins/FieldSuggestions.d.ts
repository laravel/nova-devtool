declare namespace _default {
    function data(): {
        suggestionsUid: number;
    };
    namespace computed {
        /**
         * The `<datalist>` id, unique per component instance so fields sharing
         * an attribute (e.g. inside Repeater rows) don't share suggestions.
         *
         * @returns {string}
         */
        function suggestionsId(): string;
        /**
         * @returns {string[]}
         */
        function suggestions(): string[];
        /**
         * @returns {{[key: string]: any}}
         */
        function suggestionsAttributes(): {
            [key: string]: any;
        };
    }
}
export default _default;
