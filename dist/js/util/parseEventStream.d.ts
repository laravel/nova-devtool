export interface StreamedEvent {
    event: string;
    data: string;
}
/**
 * Parse the complete events of a server-sent event stream, from the given offset of the text received so far.
 *
 * Returns the events and the offset to continue from once more text is received, so an event that is still being
 * received is parsed with the next call.
 */
export default function parseEventStream(text: string, offset?: number): {
    events: StreamedEvent[];
    offset: number;
};
