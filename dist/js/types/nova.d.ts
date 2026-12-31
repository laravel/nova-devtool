import type { Router } from '@inertiajs/core';
import type { HttpInstance, HttpRequestConfig, HttpResponse } from './http';
/** The console logger, `Nova.$logger`. */
export interface NovaLogger {
    /** Log a debugging message. */
    debug(...messages: any[]): void;
    /** Log a warning. */
    warn(...messages: any[]): void;
    /** Log an error. */
    error(...messages: any[]): void;
    /**
     * Warn, once per feature, that one of Nova's frontend APIs is deprecated.
     *
     * @param feature What is deprecated, e.g. "`Nova.debug()`".
     */
    deprecated(feature: string, options?: {
        since?: string;
        use?: string;
        removedIn?: string;
    }): void;
}
/** The progress bar, `Nova.$progress`. */
export interface NovaProgress {
    start(): void;
    done(): void;
    set(n: number): void;
    inc(amount?: number): void;
    isStarted(): boolean;
    remove(): void;
    readonly status: number | null;
}
/** The parts of the global `Nova` object that the code in `resources/js` uses. */
export interface NovaInstance {
    readonly $router: Router;
    readonly $logger: NovaLogger;
    readonly $progress: NovaProgress;
    $emit(event: string, ...payload: any[]): void;
    config(key: string): any;
    request(options?: null): HttpInstance;
    request(options: HttpRequestConfig): Promise<HttpResponse>;
    url(path: string, parameters?: any): string;
    visit(path: string | {
        url: string;
        remote: boolean;
    }, options?: any): void;
    redirectToLogin(): void;
    success(message: string): void;
    error(message: string): void;
    info(message: string): void;
    warning(message: string): void;
    formatNumber(number: number | string, format?: any): string;
}
