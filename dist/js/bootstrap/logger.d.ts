/**
 * Nova's console logger (`Nova.$logger`). It only writes to the console in
 * debug mode (when `app.debug` is enabled), so production consoles stay quiet.
 *
 * Nova's own frontend deprecations go through `deprecated()`, so they share one
 * message format, warn once each, and can be found by searching for
 * `$logger.deprecated(`.
 *
 * @param {() => boolean} isDebugging
 * @returns {{ debug: (...messages: any[]) => void, warn: (...messages: any[]) => void, error: (...messages: any[]) => void, deprecated: (feature: string, options?: { since?: string, use?: string, removedIn?: string }) => void }}
 */
export function createLogger(isDebugging: () => boolean): {
    debug: (...messages: any[]) => void;
    warn: (...messages: any[]) => void;
    error: (...messages: any[]) => void;
    deprecated: (feature: string, options?: {
        since?: string;
        use?: string;
        removedIn?: string;
    }) => void;
};
