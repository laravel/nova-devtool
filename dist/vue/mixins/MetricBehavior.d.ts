declare namespace _default {
    namespace props {
        namespace card {
            let type: ObjectConstructor;
            let required: boolean;
        }
        namespace dashboard {
            let type_1: StringConstructor;
            export { type_1 as type };
            let required_1: boolean;
            export { required_1 as required };
        }
        namespace resourceName {
            let type_2: StringConstructor;
            export { type_2 as type };
            let _default: string;
            export { _default as default };
        }
        namespace resourceId {
            let type_3: (NumberConstructor | StringConstructor)[];
            export { type_3 as type };
            let _default_1: string;
            export { _default_1 as default };
        }
        namespace lens {
            let type_4: StringConstructor;
            export { type_4 as type };
            let _default_2: string;
            export { _default_2 as default };
        }
    }
    function data(): {
        metricUniqueId: string;
        metricFetchCount: number;
        usedInitialMetricValue: boolean;
        stopWaitingForMetricValue: any;
        cancelMetricReload: any;
    };
    function created(): void;
    function mounted(): void;
    function beforeUnmount(): void;
    namespace methods {
        function fetch(): any;
        /**
         * Get the metric's value for the selected range.
         *
         * On a page that renders the metric's value, reload only that prop with
         * the range. Elsewhere, or when the reload fails or leaves the value
         * empty, request the metric's endpoint.
         */
        function fetchSelectedRange(): Promise<any>;
        /**
         * Get the range the card starts with: the one the URL keeps for it, if
         * it's one of the card's ranges, else the card's default range.
         *
         * @returns {string|number|null}
         */
        function initialRangeKey(): string | number | null;
        /**
         * Keep the selected range in the URL, so a reload shows the same range.
         * The default range leaves the URL without it.
         *
         * @param {string|number} key
         */
        function rememberRange(key: string | number): Promise<void>;
        /**
         * Use the metric's value from the Inertia page, as its endpoint responds
         * with it. Without a value, such as when the metric failed, request it.
         *
         * @param {string} prop
         * @param {number} fetchCount
         */
        function fetchFromPage(prop: string, fetchCount: number): any;
        /**
         * @returns [Function]
         */
        function handleFetchCallback(): () => void;
    }
    namespace computed {
        /**
         * @returns {string}
         */
        function metricEndpoint(): string;
        /**
         * Get the query string parameter keeping the card's selected range.
         *
         * @returns {string}
         */
        function rangeParameter(): string;
        /**
         * Get the card's default range.
         *
         * @returns {string|number|null}
         */
        function defaultRangeKey(): string | number | null;
        /**
         * Get the Inertia page prop holding the metric's first value, if any.
         *
         * Dashboard, index, lens and detail pages render the first value of their
         * own metrics as a deferred prop, so their metrics load in one request.
         *
         * @returns {string|null}
         */
        function metricValueProp(): string | null;
        /**
         * @returns {{[key: string]: any}}
         */
        function metricPayload(): {
            [key: string]: any;
        };
    }
}
export default _default;
