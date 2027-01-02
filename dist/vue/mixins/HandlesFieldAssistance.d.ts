declare namespace _default {
    let props: Pick<{
        nested: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        preventInitialLoading: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        showHelpText: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        shownViaNewRelationModal: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        resourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        resourceName: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        relatedResourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        relatedResourceName: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        field: {
            type: import("vue").PropType<any>;
            required: true;
        };
        viaResource: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        viaResourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        viaRelationship: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        relationshipType: {
            type: StringConstructor;
            default: string;
            required: boolean;
        };
        shouldOverrideMeta: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        disablePagination: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        clickAction: {
            type: StringConstructor;
            default: string;
            required: boolean;
            validator: (val: any) => boolean;
        };
        mode: {
            type: StringConstructor;
            default: string;
            required: boolean;
            validator: (v: any) => boolean;
        };
    }, "resourceId" | "resourceName" | "relatedResourceId" | "relatedResourceName" | "field" | "viaRelationship" | "mode">;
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
