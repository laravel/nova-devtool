import { Errors } from '../../js/util/FormValidation';
import type { Emitter } from '../../vue/types/emitter';
/** What a form passes to the component of each field. */
export interface FormFieldProps {
    field: any;
    errors: Errors;
    mode: string;
    showHelpText: boolean;
    /** Tells the forms of a page apart, so a field only hears the other fields of its own form. */
    formUniqueId?: string;
    resourceName?: string;
    resourceId?: string | number;
    relatedResourceName?: string;
    relatedResourceId?: string | number;
    viaResource?: string;
    viaResourceId?: string | number;
    viaRelationship?: string;
    shownViaNewRelationModal: boolean;
    /** Instead of the endpoint for the kind of form. */
    syncEndpoint?: string;
}
/**
 * Get what the form passes to the component of a field, whether the component declares it or not. The properties are
 * reactive, as those of `defineProps()`. Call it in `setup()`.
 */
export declare function useFormFieldProps(): {
    props: FormFieldProps;
    emit: Emitter;
};
