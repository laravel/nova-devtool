import type { PropType } from 'vue';
import { Errors } from '../../js/util/FormValidation';
import type { Emitter } from '../../vue/types/emitter';
import { type FormEventsProps } from './useFormEvents';
export interface FormFieldProps extends FormEventsProps {
    mode?: string;
    /** The validation errors of the form. */
    errors?: Errors;
    resourceName?: string;
    resourceId?: string | number;
    relatedResourceName?: string;
    relatedResourceId?: string | number;
    viaResource?: string;
    viaResourceId?: string | number;
    viaRelationship?: string;
    shownViaNewRelationModal?: boolean;
    /** Instead of the endpoint for the kind of form. */
    syncEndpoint?: string;
}
/**
 * The props that `useFormField()` reads, for `defineProps()`. Nothing fails when a component leaves one out, but a field
 * that depends on others then syncs with the wrong endpoint on some forms, such as in a repeater.
 */
export declare const formFieldProps: {
    field: {
        type: PropType<any>;
        required: true;
    };
    mode: {
        type: StringConstructor;
        default: string;
    };
    errors: {
        type: PropType<Errors>;
        default: () => Errors;
    };
    formUniqueId: {
        type: StringConstructor;
    };
    resourceName: {
        type: StringConstructor;
    };
    resourceId: {
        type: PropType<number | string>;
    };
    relatedResourceName: {
        type: StringConstructor;
    };
    relatedResourceId: {
        type: PropType<number | string>;
    };
    viaResource: {
        type: StringConstructor;
    };
    viaResourceId: {
        type: PropType<number | string>;
    };
    viaRelationship: {
        type: StringConstructor;
    };
    shownViaNewRelationModal: {
        type: BooleanConstructor;
        default: boolean;
    };
    syncEndpoint: {
        type: StringConstructor;
    };
};
/** What a field does in its own way, as the methods that a component with the mixin overrides. */
export interface FormFieldOptions {
    /** Get the value of a field that doesn't have one. It's an empty string by default. */
    fieldDefaultValue?: () => any;
    /**
     * Get the field's value in the form that the component edits, from what the server sent. It replaces the mixin's
     * `setInitialValue()`. It runs during `setup()` too, so it can't use what the composable returns.
     */
    initialValue?: (field: any, value: any) => any;
    /** Add the field's value to the data of the form. */
    fill?: (formData: FormData) => void;
    /** Handle a value that something else sets, such as another field. */
    listenToValueChanges?: (value: any) => void;
    /** Get what the field itself sends when it syncs. It's only its value by default. */
    currentFieldValues?: () => Record<string, any>;
    /** Update the component after a sync. */
    onSyncedField?: () => void;
    /** Restore more of the field than its value, when the server sent none. */
    revertSyncedFieldToPreviousValue?: (previous: any) => void;
    /** Determine if a sync left the value as it was. */
    syncedFieldValueHasNotChanged?: () => boolean;
    /** Tell the other fields that a sync changed the value. */
    emitOnSyncedFieldValueChange?: () => void;
}
/**
 * Edit the value of a form's field, as the `FormField` and `DependentFormField` mixins do. When the field depends on
 * others, the server sends it again each time one of them changes. It also has the field's validation errors, as the
 * `HandlesValidationErrors` mixin does. Call it in `setup()`.
 *
 * Everything it returns is about the field as it is now, after the last sync.
 *
 * @param props The props of the component. Don't destructure them, so their changes are followed.
 * @param emit The component's `emit`, with the `field-changed`, `field-shown` and `field-hidden` events.
 */
export declare function useFormField(props: FormFieldProps, emit: Emitter, options?: FormFieldOptions): {
    value: import("vue").Ref<any, any>;
    currentField: import("vue").ComputedRef<any>;
    syncedField: import("vue").Ref<any, any>;
    isVisible: import("vue").ComputedRef<boolean>;
    isReadonly: import("vue").ComputedRef<boolean>;
    isImmutable: import("vue").ComputedRef<boolean>;
    isActionRequest: import("vue").ComputedRef<boolean>;
    placeholder: import("vue").ComputedRef<string>;
    dependsOn: import("vue").ComputedRef<Record<string, any>>;
    currentFieldValues: import("vue").ComputedRef<Record<string, any>>;
    dependentFieldValues: import("vue").ComputedRef<Record<string, any>>;
    encodedDependentFieldValues: import("vue").ComputedRef<string>;
    editMode: import("vue").Ref<"create" | "update" | "attach" | "update-attached", "create" | "update" | "attach" | "update-attached">;
    syncFieldEndpoint: import("vue").ComputedRef<string>;
    setInitialValue: () => void;
    fieldDefaultValue: () => any;
    fill: (formData: FormData) => void;
    fillIfVisible: (formData: FormData, attribute: string, value: any) => void;
    handleChange: (event: {
        target: any;
    }) => void;
    listenToValueChanges: (value: any) => void;
    syncField: () => void;
    errorClass: string;
    errorClasses: import("vue").ComputedRef<string[]>;
    fieldAttribute: import("vue").ComputedRef<string>;
    validationKey: import("vue").ComputedRef<string>;
    hasError: import("vue").ComputedRef<boolean>;
    firstError: import("vue").ComputedRef<string | undefined>;
    nestedAttribute: import("vue").ComputedRef<string | undefined>;
    nestedValidationKey: import("vue").ComputedRef<string | undefined>;
    hasFormUniqueId: import("vue").ComputedRef<boolean>;
    fieldAttributeValueEventName: import("vue").ComputedRef<string>;
    fieldAttributeChangeEventName: import("vue").ComputedRef<string>;
    getFieldAttributeValueEventName: (attribute: string) => string;
    getFieldAttributeChangeEventName: (attribute: string) => string;
    emitFieldValue: (attribute: string, value: any) => void;
    emitFieldValueChange: (attribute: string, value: any) => void;
};
