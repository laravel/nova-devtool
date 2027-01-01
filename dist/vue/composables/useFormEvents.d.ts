export interface FormEventsProps {
    field: any;
    /** Tells the forms of a page apart, so a field only hears the other fields of its own form. */
    formUniqueId?: string;
}
/**
 * Tell the other fields of a form that a field changed, as the `FormEvents` mixin does.
 *
 * @param props The props of the component. Don't destructure them, so their changes are followed.
 */
export declare function useFormEvents(props: FormEventsProps): {
    fieldAttribute: import("vue").ComputedRef<string>;
    hasFormUniqueId: import("vue").ComputedRef<boolean>;
    fieldAttributeValueEventName: import("vue").ComputedRef<string>;
    fieldAttributeChangeEventName: import("vue").ComputedRef<string>;
    getFieldAttributeValueEventName: (attribute: string) => string;
    getFieldAttributeChangeEventName: (attribute: string) => string;
    emitFieldValue: (attribute: string, value: any) => void;
    emitFieldValueChange: (attribute: string, value: any) => void;
};
