/**
 * Get the toasts a response's headers carry, if any.
 *
 * @param {Record<string, string>|undefined} headers
 * @returns {Array<{ type: string, message: string }>|null}
 */
export function toastsFromHeaders(headers: Record<string, string> | undefined): Array<{
    type: string;
    message: string;
}> | null;
/**
 * Create a handler for Inertia's `flash` event that shows Nova's toasts.
 *
 * The event fires with the page's whole flash data, which keeps Nova's toasts
 * when other flash data is added to the page, so each list of toasts is only
 * shown once.
 *
 * @param {(toast: { type: string, message: string }) => void} show
 * @returns {(flash: object|undefined) => void}
 */
export function createToastFlashHandler(show: (toast: {
    type: string;
    message: string;
}) => void): (flash: object | undefined) => void;
/**
 * The Inertia flash data key holding the toasts the server flashed with
 * `Nova::flash()`. Matches `Nova::TOASTS_FLASH_KEY`.
 */
export const TOASTS_FLASH_KEY: "novaToasts";
/**
 * The response header carrying the toasts flashed during a `Nova.request()`
 * call. Matches `HandleInertiaRequests::TOASTS_HEADER`.
 */
export const TOASTS_HEADER: "x-nova-flash";
