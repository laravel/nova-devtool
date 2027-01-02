declare namespace _default {
    export { FormField as extends };
    export let emits: string[];
    export let props: {
        syncEndpoint: {
            type: StringConstructor;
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
    };
    export function data(): {
        syncRequestId: number;
        watchedFields: {};
        watchedEvents: {};
        syncedField: any;
        pivot: boolean;
        editMode: string;
    };
    export function mounted(): void;
    export function beforeUnmount(): void;
    export namespace methods {
        function setInitialValue(): void;
        /**
         * Provide a function to fills FormData when field is visible.
         *
         * @param {FormData} formData
         * @param {string} attribute
         * @param {any} value
         */
        function fillIfVisible(formData: FormData, attribute: string, value: any): void;
        /**
         * Queue a sync of the field with the current form values. Fields of the
         * same form that sync at the same time share a single request.
         */
        function syncField(): void;
        /**
         * Apply the synced field from the server.
         *
         * @param {object} field
         */
        function applySyncedField(field: object): void;
        function revertSyncedFieldToPreviousValue(field: any): void;
        function onSyncedField(): void;
        function emitOnSyncedFieldValueChange(): void;
        /**
         * @returns {boolean}
         */
        function syncedFieldValueHasNotChanged(): boolean;
    }
    export namespace computed {
        /**
         * Determine the current field
         *
         * @returns {object}
         */
        function currentField(): object;
        /**
         * Determine if the field is in visible mode.
         *
         * @returns {boolean}
         */
        function currentlyIsVisible(): boolean;
        /**
         * Determine if the field is in readonly mode.
         *
         * @returns {boolean}
         */
        function currentlyIsReadonly(): boolean;
        /**
         * Determine if the field is in immutable state.
         *
         * @return {boolean}
         */
        function currentlyIsImmutable(): boolean;
        /**
         * @returns {string[]}
         */
        function dependsOn(): string[];
        /**
         * @returns {{[key: string]: any}}
         */
        function currentFieldValues(): {
            [key: string]: any;
        };
        /**
         * @returns {{[key: string]: any}}
         */
        function dependentFieldValues(): {
            [key: string]: any;
        };
        /**
         * @returns {string}
         */
        function encodedDependentFieldValues(): string;
        /**
         * Get the correct field sync endpoint URL.
         *
         * @returns {string}
         */
        function syncFieldEndpoint(): string;
    }
}
export default _default;
import FormField from './FormField';
