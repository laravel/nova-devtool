import type Nova from '../nova';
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
/**
 * The global `Nova` object in the code that Vue and React share. What each of them has its own version of is left out.
 */
export type NovaInstance = Omit<Nova, 'app' | 'countdown' | 'boot' | 'slot'>;
