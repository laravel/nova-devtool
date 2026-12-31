import type { Router } from '@inertiajs/core';
import type { HttpInstance, HttpRequestConfig, HttpResponse } from './http';
/** The parts of the global `Nova` object that the code in `resources/js` uses. */
export interface NovaInstance {
    readonly $router: Router;
    readonly $logger: {
        debug(...messages: any[]): void;
        warn(...messages: any[]): void;
        error(...messages: any[]): void;
        deprecated(feature: string, options?: {
            since?: string;
            use?: string;
            removedIn?: string;
        }): void;
    };
    config(key: string): any;
    request(options?: null): HttpInstance;
    request(options: HttpRequestConfig): Promise<HttpResponse>;
    url(path: string, parameters?: any): string;
    visit(path: string | {
        url: string;
        remote: boolean;
    }, options?: any): void;
    success(message: string): void;
    error(message: string): void;
    info(message: string): void;
    warning(message: string): void;
    formatNumber(number: number | string, format?: any): string;
}
