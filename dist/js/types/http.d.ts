/** The types of Nova's HTTP client, which has the commonly used parts of axios' API: see `bootstrap/http.js`. */
export interface HttpRequestConfig {
    url?: string;
    baseURL?: string;
    method?: string;
    params?: object | URLSearchParams;
    data?: any;
    headers?: Record<string, any>;
    signal?: AbortSignal;
    /** From any copy of axios. */
    cancelToken?: object;
    timeout?: number;
    onUploadProgress?: (event: HttpProgress) => void;
    onDownloadProgress?: (event: HttpDownloadProgress) => void;
    responseType?: 'json' | 'text' | 'blob' | 'arraybuffer';
    validateStatus?: ((status: number) => boolean) | null;
}
export interface HttpProgress {
    /** From 0 to 1, when the total is known. */
    progress?: number;
    loaded: number;
    total?: number;
}
export interface HttpDownloadProgress extends HttpProgress {
    /** The native event, whose request has the body received so far in its `responseText`. */
    event: ProgressEvent<XMLHttpRequest>;
}
export interface HttpResponse<T = any> {
    data: T;
    status: number;
    statusText: string;
    headers: Record<string, string>;
    config: HttpRequestConfig;
}
/** What a failed request rejects with, which has no response when the server couldn't be reached. */
export interface HttpError extends Error {
    response?: Pick<HttpResponse, 'data' | 'status' | 'headers'>;
}
export type HttpMethod = (url: string, config?: HttpRequestConfig) => Promise<HttpResponse>;
export type HttpMethodWithData = (url: string, data?: any, config?: HttpRequestConfig) => Promise<HttpResponse>;
export interface HttpInterceptorManager {
    use(fulfilled?: Function, rejected?: Function): number;
    eject(id: number): void;
    clear(): void;
    forEach(callback: (handler: {
        fulfilled?: Function;
        rejected?: Function;
    }) => void): void;
}
export interface HttpInstance {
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
        request: HttpInterceptorManager;
        response: HttpInterceptorManager;
    };
}
