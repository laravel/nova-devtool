import { type FormEventsProps } from './useFormEvents';
import type { Emitter } from '../../vue/types/emitter';
export interface FormFieldProps extends FormEventsProps {
    mode?: string;
}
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
}
/**
 * Edit the value of a form's field, as the `FormField` mixin does. Call it in `setup()`.
 *
 * @param props The props of the component. Don't destructure them, so their changes are followed.
 * @param emit The component's `emit`, with the `field-changed` event.
 */
export declare function useFormField(props: FormFieldProps, emit: Emitter, options?: FormFieldOptions): {
    value: import("vue").Ref<any, any>;
    isVisible: import("vue").ComputedRef<boolean>;
    isReadonly: import("vue").ComputedRef<boolean>;
    isImmutable: import("vue").ComputedRef<boolean>;
    isActionRequest: import("vue").ComputedRef<boolean>;
    placeholder: import("vue").ComputedRef<string>;
    setInitialValue: () => void;
    fieldDefaultValue: () => any;
    fill: (formData: FormData) => void;
    fillIfVisible: (formData: FormData, attribute: string, value: any) => void;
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
