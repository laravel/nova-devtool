/** What a resource is called, and what the user may do with it, as `Nova.config('resources')` has it. */
export interface ResourceInformation {
    uriKey: string;
    label: string;
    singularLabel: string;
    createButtonLabel: string;
    updateButtonLabel: string;
    searchable: boolean;
    authorizedToCreate: boolean;
    debounce: number;
    savedLenses: boolean;
    prefetch?: boolean;
    promptableFilters?: boolean;
    [key: string]: unknown;
}
/** A record to choose in a relationship field or filter. Empty values are left out. */
export interface RelatableResource {
    value?: string | number;
    display?: string;
    subtitle?: string;
    avatar?: string;
    [key: string]: unknown;
}
/** The records to choose from in a relationship field or filter. */
export interface AvailableResources {
    resources: RelatableResource[];
    softDeletes: boolean;
    withTrashed: boolean;
}
/** Whether the records of a resource can be trashed. */
export interface SoftDeleteStatus {
    softDeletes: boolean;
}
/** A lens of a resource, as its index lists it. */
export interface LensInformation {
    uriKey: string;
    name: string;
    /** Only for one that the user saved. */
    savedLensId?: string | number | null;
}
