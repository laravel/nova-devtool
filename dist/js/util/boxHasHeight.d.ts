/**
 * Whether a field's `->box()` gives its control a height, such as `h-md`, `max-h-96` or `md:size-40`.
 *
 * @param {{ box?: { control?: string[] } }} field
 * @returns {boolean}
 */
export default function boxHasHeight(field: {
    box?: {
        control?: string[];
    };
}): boolean;
