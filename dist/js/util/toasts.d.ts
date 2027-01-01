/** A message that the server flashed. */
export interface Toast {
    /** `success`, `error`, `warning` or `info`. */
    type: string;
    message: string;
}
/**
 * The Inertia flash data key holding the toasts the server flashed with
 * `Nova::flash()`. Matches `Nova::TOASTS_FLASH_KEY`.
 */
export declare const TOASTS_FLASH_KEY = "novaToasts";
/**
 * The response header carrying the toasts flashed during a `Nova.request()`
 * call. Matches `HandleInertiaRequests::TOASTS_HEADER`.
 */
export declare const TOASTS_HEADER = "x-nova-flash";
/**
 * Get the toasts a response's headers carry, if any.
 */
export declare function toastsFromHeaders(headers: Record<string, any> | null | undefined): Toast[] | null;
/**
 * Create a handler for Inertia's `flash` event that shows Nova's toasts.
 *
 * The event fires with the page's whole flash data, which keeps Nova's toasts
 * when other flash data is added to the page, so each list of toasts is only
 * shown once.
 */
export declare function createToastFlashHandler(show: (toast: Toast) => void): (flash?: Record<string, unknown> | null) => void;
