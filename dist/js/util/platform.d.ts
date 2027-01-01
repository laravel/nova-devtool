/**
 * Determine if the user is on an Apple platform (macOS, iOS or iPadOS), whose
 * keyboard shortcuts use Cmd (⌘) instead of Ctrl.
 */
export declare function isMac(userAgent?: string): boolean;
/**
 * Get the label of the shortcut modifier key, to show before a key: "⌘" on
 * Apple platforms, "Ctrl+" elsewhere.
 */
export declare function modifierKeyLabel(userAgent?: string): string;
