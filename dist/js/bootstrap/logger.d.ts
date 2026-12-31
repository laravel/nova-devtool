import type { NovaLogger } from '../../js/types/nova';
/**
 * Nova's console logger (`Nova.$logger`). It only writes to the console in
 * debug mode (when `app.debug` is enabled), so production consoles stay quiet.
 *
 * Nova's own frontend deprecations go through `deprecated()`, so they share one
 * message format, warn once each, and can be found by searching for
 * `$logger.deprecated(`.
 */
export declare function createLogger(isDebugging: () => boolean): NovaLogger;
