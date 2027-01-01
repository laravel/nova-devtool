import type { PropType } from 'vue';
import type { Emitter } from '../../vue/types/emitter';
import { type FormFieldOptions, type FormFieldProps } from './useFormField';
/** Where the field's form is, which the server needs to sync the field. */
export interface DependentFormFieldProps extends FormFieldProps {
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
 * The props that `useDependentFormField()` reads, for `defineProps()`. Nothing fails when a component leaves one out, but
 * the field then syncs with the wrong endpoint on some forms, such as in a repeater.
 */
export declare const dependentFormFieldProps: {
    field: {
        type: PropType<any>;
        required: true;
    };
    mode: {
        type: StringConstructor;
        default: string;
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
export interface DependentFormFieldOptions extends FormFieldOptions {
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
 * Edit the value of a form's field that depends on other fields, as the `DependentFormField` mixin does: when one of
 * them changes, the server sends the field again. Call it in `setup()`.
 *
 * @param props The props of the component. Don't destructure them, so their changes are followed.
 * @param emit The component's `emit`, with the `field-changed`, `field-shown` and `field-hidden` events.
 */
export declare function useDependentFormField(props: DependentFormFieldProps, emit: Emitter, options?: DependentFormFieldOptions): {
    currentField: import("vue").ComputedRef<any>;
    syncedField: import("vue").Ref<any, any>;
    currentlyIsVisible: import("vue").ComputedRef<boolean>;
    currentlyIsReadonly: import("vue").ComputedRef<boolean>;
    currentlyIsImmutable: import("vue").ComputedRef<boolean>;
    placeholder: import("vue").ComputedRef<string>;
    dependsOn: import("vue").ComputedRef<Record<string, any>>;
    currentFieldValues: import("vue").ComputedRef<Record<string, any>>;
    dependentFieldValues: import("vue").ComputedRef<Record<string, any>>;
    encodedDependentFieldValues: import("vue").ComputedRef<string>;
    editMode: import("vue").Ref<"create" | "update" | "attach" | "update-attached", "create" | "update" | "attach" | "update-attached">;
    syncFieldEndpoint: import("vue").ComputedRef<string>;
    setInitialValue: () => void;
    fillIfVisible: (formData: FormData, attribute: string, value: any) => void;
    syncField: () => void;
    value: import("vue").Ref<any, any>;
    isVisible: import("vue").ComputedRef<boolean>;
    isReadonly: import("vue").ComputedRef<boolean>;
    isImmutable: import("vue").ComputedRef<boolean>;
    isActionRequest: import("vue").ComputedRef<boolean>;
    fieldDefaultValue: () => any;
    fill: (formData: FormData) => void;
    handleChange: (event: {
        target: any;
    }) => void;
    listenToValueChanges: (value: any) => void;
    fieldAttribute: import("vue").ComputedRef<string>;
    hasFormUniqueId: import("vue").ComputedRef<boolean>;
    fieldAttributeValueEventName: import("vue").ComputedRef<string>;
    fieldAttributeChangeEventName: import("vue").ComputedRef<string>;
    getFieldAttributeValueEventName: (attribute: string) => string;
    getFieldAttributeChangeEventName: (attribute: string) => string;
    emitFieldValue: (attribute: string, value: any) => void;
    emitFieldValueChange: (attribute: string, value: any) => void;
};
