import type { HttpError, HttpInstance } from '../../js/types/http';
/**
 * Class extracted from https://github.com/spatie/form-backend-validation
 */
/** The values of a form, by the names of its fields. */
export type FormPayloads = Record<string, any>;
/** The messages of the fields that aren't valid, by their names. */
export type ErrorCollection = Record<string, string[]>;
export interface FormOptions {
    http?: HttpInstance;
    resetOnSuccess?: boolean;
    onSuccess?: (data: any) => void;
    onFail?: (error: HttpError) => void;
}
type RequestType = 'get' | 'delete' | 'head' | 'post' | 'put' | 'patch';
export declare class Form {
    processing: boolean;
    successful: boolean;
    errors: Errors;
    protected __http: HttpInstance;
    private __options;
    private initial;
    /** The fields of the form. */
    [field: string]: any;
    /**
     * Create a new Form instance.
     */
    constructor(data?: FormPayloads, options?: FormOptions);
    withData(data: FormPayloads | string[]): this;
    withErrors(errors: ErrorCollection): this;
    withOptions(options: FormOptions): this;
    /**
     * Fetch all relevant data for the form.
     */
    data(): FormPayloads;
    /**
     * Fetch specific data for the form.
     */
    only(fields: string[]): FormPayloads;
    /**
     * Reset the form fields.
     */
    reset(): void;
    setInitialValues(values: FormPayloads): void;
    populate(data: FormPayloads): this;
    /**
     * Clear the form fields.
     */
    clear(): void;
    /**
     * Send a POST request to the given URL.
     */
    post(url: string): Promise<any>;
    /**
     * Send a PUT request to the given URL.
     */
    put(url: string): Promise<any>;
    /**
     * Send a PATCH request to the given URL.
     */
    patch(url: string): Promise<any>;
    /**
     * Send a DELETE request to the given URL.
     */
    delete(url: string): Promise<any>;
    /**
     * Submit the form.
     */
    submit(requestType: RequestType, url: string): Promise<any>;
    hasFiles(): boolean;
    hasFilesDeep(object: any): boolean;
    /**
     * Handle a successful form submission.
     */
    onSuccess(_data: any): void;
    /**
     * Handle a failed form submission.
     */
    onFail(error: HttpError): void;
    /**
     * Get the error message(s) for the given field.
     */
    hasError(field: string): boolean;
    /**
     * Get the first error message for the given field.
     */
    getError(field: string): string | undefined;
    /**
     * Get the error messages for the given field.
     */
    getErrors(field: string): string[];
    __validateRequestType(requestType: string): void;
    static create(data?: FormPayloads): Form;
}
export declare class Errors {
    errors: ErrorCollection;
    /**
     * Create a new Errors instance.
     */
    constructor(errors?: ErrorCollection);
    /**
     * Get all the errors.
     */
    all(): ErrorCollection;
    /**
     * Determine if any errors exists for the given field or object.
     */
    has(field: string): boolean;
    /**
     * Get the first error for the given field or object.
     */
    first(field: string): string | undefined;
    /**
     * Get the errors for the given field or object.
     */
    get(field: string): string[];
    /**
     * Determine if we have any errors.
     * Or return errors for the given keys.
     */
    any(keys?: string[]): boolean | ErrorCollection;
    /**
     * Record the new errors.
     */
    record(errors?: ErrorCollection): void;
    /**
     * Clear a specific field, object or all error fields.
     */
    clear(field?: string | null): void;
}
export {};
