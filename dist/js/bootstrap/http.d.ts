/**
 * Determine if the given error is from a cancelled request.
 *
 * @param {any} value
 * @returns {boolean}
 */
export function isCancel(value: any): boolean;
/**
 * Create an abort signal for a request, and pass its cancel function to the
 * callback, like an axios `CancelToken` executor.
 *
 * @param {(cancel: () => void) => void} callback
 * @returns {AbortSignal}
 */
export function cancelSignal(callback: (cancel: () => void) => void): AbortSignal;
/**
 * Create an HTTP client instance: Nova's own handling of expired sessions,
 * CSRF tokens and server errors is registered first.
 *
 * @returns {HttpInstance}
 */
export function createHttp(): HttpInstance;
/**
 * Add the params to the URL's query string, the way axios serializes them:
 * `null` and `undefined` are left out, arrays use `key[]`, and nested objects
 * use `key[child]`.
 *
 * @param {string} url
 * @param {object|URLSearchParams|undefined} params
 * @returns {string}
 */
export function buildUrl(url: string, params: object | URLSearchParams | undefined): string;
/**
 * Handle an error response from Nova: show server errors, and redirect when
 * the session or the CSRF token expired, or the request was forbidden.
 *
 * Returns `false` when it already navigated away and the caller should stop.
 *
 * @param {{status: number, data?: any}} response
 * @returns {boolean|undefined}
 */
export function handleErrorResponse(response: {
    status: number;
    data?: any;
}): boolean | undefined;
/**
 * The error a cancelled request rejects with. axios' `isCancel()` checks the
 * `__CANCEL__` flag, so it recognises this error too.
 */
export class CanceledError extends Error {
    constructor(message: any, config: any);
    code: string;
    config: any;
    isAxiosError: boolean;
    __CANCEL__: boolean;
}
export type HttpRequestConfig = {
    url?: string;
    baseURL?: string;
    method?: string;
    params?: object | URLSearchParams;
    data?: any;
    headers?: Record<string, any>;
    signal?: AbortSignal;
    cancelToken?: object;
    timeout?: number;
    onUploadProgress?: Function;
    onDownloadProgress?: Function;
    responseType?: "json" | "text" | "blob" | "arraybuffer";
    validateStatus?: ((status: number) => boolean) | null;
};
export type HttpResponse = {
    data: any;
    status: number;
    statusText: string;
    headers: Record<string, string>;
    config: HttpRequestConfig;
};
export type HttpMethod = (url: string, config?: HttpRequestConfig) => Promise<HttpResponse>;
export type HttpMethodWithData = (url: string, data?: any, config?: HttpRequestConfig) => Promise<HttpResponse>;
export type HttpInstance = {
    (config: HttpRequestConfig): Promise<HttpResponse>;
    (url: string, config?: HttpRequestConfig): Promise<HttpResponse>;
    request: (config: HttpRequestConfig) => Promise<HttpResponse>;
    get: HttpMethod;
    delete: HttpMethod;
    head: HttpMethod;
    options: HttpMethod;
    post: HttpMethodWithData;
    put: HttpMethodWithData;
    patch: HttpMethodWithData;
    getUri: (config?: HttpRequestConfig) => string;
    defaults: {
        baseURL?: string;
        headers: Record<string, any>;
    };
    interceptors: {
        request: InterceptorManager;
        response: InterceptorManager;
    };
};
/**
 * Interceptors, registered with `use()` like axios'.
 */
declare class InterceptorManager {
    handlers: any[];
    /**
     * @param {Function} [fulfilled]
     * @param {Function} [rejected]
     * @returns {number}
     */
    use(fulfilled?: Function, rejected?: Function): number;
    /**
     * @param {number} id
     */
    eject(id: number): void;
    clear(): void;
    /**
     * @param {(handler: { fulfilled?: Function, rejected?: Function }) => void} callback
     */
    forEach(callback: (handler: {
        fulfilled?: Function;
        rejected?: Function;
    }) => void): void;
}
export {};
