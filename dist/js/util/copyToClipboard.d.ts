/**
 * Copy text to the clipboard. Browsers only have `navigator.clipboard` on a secure page, so others select it in an input.
 */
export default function copyToClipboard(value: string): Promise<void>;
