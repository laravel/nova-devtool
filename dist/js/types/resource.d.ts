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
