import type { HttpInstance, HttpRequestConfig } from '../../js/types/http';
/**
 * The error a cancelled request rejects with. axios' `isCancel()` checks the
 * `__CANCEL__` flag, so it recognises this error too.
 */
export declare class CanceledError extends Error {
    code: string;
    config: HttpRequestConfig | undefined;
    isAxiosError: boolean;
    __CANCEL__: boolean;
    constructor(message?: string, config?: HttpRequestConfig);
}
/**
 * Determine if the given error is from a cancelled request.
 */
export declare function isCancel(value: any): boolean;
/**
 * Create an abort signal for a request, and pass its cancel function to the
 * callback, like an axios `CancelToken` executor.
 */
export declare function cancelSignal(callback: (cancel: () => void) => void): AbortSignal;
/**
 * Create an HTTP client instance: Nova's own handling of expired sessions,
 * CSRF tokens and server errors is registered first.
 */
export declare function createHttp(): HttpInstance;
/**
 * Add the params to the URL's query string, the way axios serializes them:
 * `null` and `undefined` are left out, arrays use `key[]`, and nested objects
 * use `key[child]`.
 */
export declare function buildUrl(url: string, params: object | URLSearchParams | null | undefined): string;
/**
 * Handle an error response from Nova: show server errors, and redirect when
 * the session or the CSRF token expired, or the request was forbidden.
 *
 * Returns `false` when it already navigated away and the caller should stop.
 */
export declare function handleErrorResponse(response: {
    status: number;
    data?: any;
}): boolean | undefined;
