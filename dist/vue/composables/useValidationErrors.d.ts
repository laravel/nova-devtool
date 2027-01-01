import { type MaybeRefOrGetter } from 'vue';
import { Errors } from '../../js/util/FormValidation';
/**
 * Get the validation errors of a form's field, as the `HandlesValidationErrors` mixin does. It also finds those of a
 * field in a repeater's row. Call it in `setup()`.
 *
 * @param field The `field` prop, as a getter or a ref to follow its changes.
 * @param errors The `errors` prop, in the same way.
 */
export declare function useValidationErrors(field: MaybeRefOrGetter<any>, errors?: MaybeRefOrGetter<Errors | null | undefined>): {
    errorClass: string;
    errorClasses: import("vue").ComputedRef<string[]>;
    fieldAttribute: import("vue").ComputedRef<string>;
    validationKey: import("vue").ComputedRef<string>;
    hasError: import("vue").ComputedRef<boolean>;
    firstError: import("vue").ComputedRef<string | undefined>;
    nestedAttribute: import("vue").ComputedRef<string | undefined>;
    nestedValidationKey: import("vue").ComputedRef<string | undefined>;
};
