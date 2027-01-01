declare namespace _default {
    namespace props {
        namespace collapsable {
            export let type: BooleanConstructor;
            let _default: boolean;
            export { _default as default };
        }
    }
    function data(): {
        collapsed: boolean;
    };
    function created(): void;
    function unmounted(): void;
    namespace methods {
        function toggleCollapse(): void;
    }
    namespace computed {
        /**
         * @returns {string}
         */
        function ariaExpanded(): string;
        /**
         * @returns {boolean}
         */
        function shouldBeCollapsed(): boolean;
        /**
         * @returns {string}
         */
        function localStorageKey(): string;
        /**
         * @returns {boolean}
         */
        function collapsedByDefault(): boolean;
    }
}
export default _default;
