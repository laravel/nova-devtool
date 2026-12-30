declare namespace _default {
    let props: {
        [key: string]: any;
    };
    namespace methods {
        /**
         * Ask the field's assistance (`assistWith()`) to respond to the prompt for the given value.
         *
         * When the assistance streams its response, `onDelta` receives the suggestion received so far. The returned
         * promise resolves with the whole suggestion.
         *
         * @param {string} prompt
         * @param {string|null} value
         * @param {{ onDelta?: (suggestion: string) => void, signal?: AbortSignal }} options
         * @returns {Promise<string>}
         */
        function fetchAssistance(prompt: string, value: string | null, { onDelta, signal }?: {
            onDelta?: (suggestion: string) => void;
            signal?: AbortSignal;
        }): Promise<string>;
    }
    namespace computed {
        /**
         * The function that asks for the field's assistance, or `null` when the field has none.
         *
         * Assistance isn't offered on action modals.
         */
        function assistant(): any;
    }
}
export default _default;
