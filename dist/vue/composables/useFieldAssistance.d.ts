import type { FormField } from './useFormField';
/** Asks for a suggestion. `onDelta` gets what was received so far, when the assistance streams its response. */
export type Assistant = (prompt: string, value: string | null, options?: {
    onDelta?: (suggestion: string) => void;
    signal?: AbortSignal;
}) => Promise<string>;
/**
 * Ask the field's assistance (`assistWith()`) for suggestions, as the `HandlesFieldAssistance` mixin does. Call it in
 * `setup()`, with what `useFormField()` returned.
 */
export declare function useFieldAssistance({ field, isActionRequest, }: Pick<FormField, 'field' | 'isActionRequest'>): {
    assistant: import("vue").ComputedRef<Assistant | null>;
};
