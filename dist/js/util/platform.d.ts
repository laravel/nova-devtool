/**
 * Determine if the user is on an Apple platform (macOS, iOS or iPadOS), whose
 * keyboard shortcuts use Cmd (⌘) instead of Ctrl.
 *
 * @param {string} [userAgent]
 * @returns {boolean}
 */
export function isMac(userAgent?: string): boolean;
/**
 * Get the label of the shortcut modifier key, to show before a key: "⌘" on
 * Apple platforms, "Ctrl+" elsewhere.
 *
 * @param {string} [userAgent]
 * @returns {string}
 */
export function modifierKeyLabel(userAgent?: string): string;
