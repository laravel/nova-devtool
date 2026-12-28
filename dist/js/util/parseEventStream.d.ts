/**
 * Parse the complete events of a server-sent event stream, from the given offset of the text received so far.
 *
 * Returns the events and the offset to continue from once more text is received, so an event that is still being
 * received is parsed with the next call.
 *
 * @param {string} text
 * @param {number} offset
 * @returns {{ events: Array<{ event: string, data: string }>, offset: number }}
 */
export default function parseEventStream(text: string, offset?: number): {
    events: Array<{
        event: string;
        data: string;
    }>;
    offset: number;
};
