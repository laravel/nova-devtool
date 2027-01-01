interface AssistanceOptions {
    params?: object;
    onDelta?: (suggestion: string) => void;
    signal?: AbortSignal;
}
/**
 * Ask a field's assistance (`assistWith()`) to respond to a prompt for the given value.
 *
 * When the assistance streams its response, `onDelta` receives the suggestion received so far. The returned promise
 * resolves with the whole suggestion.
 */
export default function requestAssistance(endpoint: string, input: {
    prompt: string;
    value: string | null;
}, { params, onDelta, signal }?: AssistanceOptions): Promise<string>;
export {};
