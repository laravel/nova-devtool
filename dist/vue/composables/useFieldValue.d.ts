import { type MaybeRefOrGetter } from 'vue';
/**
 * Show the value of a field, as the `FieldValue` mixin does.
 *
 * @param field The `field` prop, as a getter or a ref to follow its changes.
 */
export declare function useFieldValue(field: MaybeRefOrGetter<any>): {
    fieldAttribute: import("vue").ComputedRef<string>;
    fieldHasValue: import("vue").ComputedRef<boolean>;
    usesCustomizedDisplay: import("vue").ComputedRef<boolean>;
    fieldHasValueOrCustomizedDisplay: import("vue").ComputedRef<boolean>;
    fieldValue: import("vue").ComputedRef<string | null>;
    shouldDisplayAsHtml: import("vue").ComputedRef<boolean>;
    isEqualsToValue: (value: any) => boolean;
};
