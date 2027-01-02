/**
 * Let the server render a value of the field, such as Markdown, as the `HandlesFieldPreviews` mixin does. Call it in
 * `setup()`.
 */
export declare function useFieldPreviews(): {
    fetchPreviewContent: (value: unknown) => Promise<any>;
};
