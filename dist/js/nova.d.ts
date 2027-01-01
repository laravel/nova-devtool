import { Form } from '../js/util/FormValidation';
import { LazyPage } from '../js/util/lazyPage';
import type { Router } from '@inertiajs/core';
import type { HttpInstance, HttpRequestConfig, HttpResponse } from '../js/types/http';
import type { NovaLogger, NovaProgress } from '../js/types/nova';
import type { Component, SlotEntry, SlotOptions } from '../js/util/extensions';
import type { SonnerToast, Toaster } from '../js/util/toaster';
export type { Component, HttpInstance, HttpRequestConfig, HttpResponse };
export type AppConfig = Record<string, any>;
export type BootingCallback = (app: any, store?: object) => void;
export type BootedCallback = (app: any, store?: object) => void;
type ExtendPage = (page: Component) => Component;
/** What the interface shows. */
export interface InterfaceOptions {
    pages: Record<string, Component | LazyPage>;
    layout: Component;
    errorPage: Component;
    loadingPage: Component;
    /** For a page that wasn't registered, instead of the error page. */
    unknownPage?: Component;
    /** Sonner's function, from the package for its framework. */
    toast: SonnerToast;
    slots?: Record<string, SlotEntry[]>;
    prepareComponent?: (component: Component) => Component;
}
/**
 * The parts of the global `Nova` object that don't depend on a framework: its config, HTTP client, events, shortcuts,
 * toasts, pages and slots.
 *
 * @template App What the framework creates.
 */
export default class Nova<App = any> {
    protected bootingCallbacks: BootingCallback[];
    protected bootedCallbacks: BootedCallback[];
    /** Read it with `Nova.config()`. It's replaced when the props of a page bring other values. */
    appConfig: AppConfig;
    private useShortcuts;
    protected pages: Record<string, Component | LazyPage>;
    protected layout: Component;
    protected errorPage: Component;
    protected loadingPage: Component;
    protected unknownPage: Component;
    protected prepareComponent: (component: Component) => Component;
    /** What the framework created. Booting and booted callbacks receive it, and the store. */
    app: App;
    store: any;
    /**
     * toastedjs's API on top of Sonner. Prefer `Nova.success()`, `Nova.error()`, `Nova.info()` and `Nova.warning()`.
     */
    readonly $toasted: Toaster;
    readonly $progress: NovaProgress;
    readonly $logger: NovaLogger;
    readonly $router: Router;
    protected __started: boolean;
    protected __booted: boolean;
    protected __liftOff: boolean;
    private slotRegistry;
    private pageExtensions;
    private notificationPolling?;
    /** The extended pages, kept until the page or its extensions change. */
    private extendedPages;
    constructor(config: AppConfig, { pages, layout, errorPage, loadingPage, unknownPage, toast, slots, prepareComponent, }: InterfaceOptions);
    /**
     * Create the application, with Inertia.
     */
    countdown(): void;
    /**
     * Execute the booting callbacks and show the application, once it's created and Nova has lifted off.
     */
    boot(): void;
    /**
     * Listen for keyboard shortcuts, except while they're paused.
     */
    protected setupShortcuts(): void;
    /**
     * Start the Nova app by calling each of the tool's callbacks and then creating
     * the underlying application.
     */
    liftOff(): void;
    /**
     * Register booting callback to be called before Nova starts. This is used to bootstrap
     * addons, tools, custom fields, or anything else Nova needs
     */
    booting(callback: BootingCallback): void;
    /**
     * Register booted callback to be called before Nova starts. This is used to bootstrap
     * addons, tools, custom fields, or anything else Nova needs
     */
    booted(callback: BootedCallback): void;
    /**
     * Return configuration value from a key.
     */
    config(key: string): any;
    /**
     * Return a form object configured with Nova's HTTP client.
     */
    form(data?: Record<string, any>): Form;
    /**
     * Return an HTTP client configured to make requests to Nova's API and
     * handle certain response codes. It runs on Inertia's HTTP client and
     * offers the commonly used parts of axios' API.
     */
    request(options?: null): HttpInstance;
    request(options: HttpRequestConfig): Promise<HttpResponse>;
    /**
     * Get the URL from base Nova prefix.
     */
    url(path: string, parameters?: any): string;
    hasSecurityFeatures(): boolean;
    /**
     * Register a listener on Nova's built-in event bus
     */
    $on(name: string, callback: (...payload: any[]) => any, ctx?: any): void;
    /**
     * Register a one-time listener on the event bus
     */
    $once(name: string, callback: (...payload: any[]) => any, ctx?: any): void;
    /**
     * Unregister an listener on the event bus
     */
    $off(name: string, callback?: (...payload: any[]) => any): void;
    /**
     * Emit an event on the event bus
     */
    $emit(name: string, ...payload: any[]): void;
    /**
     * Determine if Nova is missing the requested resource with the given uri key
     */
    missingResource(uriKey: string): boolean;
    /**
     * Register a keyboard shortcut.
     */
    addShortcut(keys: string | string[], callback: (event: KeyboardEvent, combo: string) => any): void;
    /**
     * Unbind a keyboard shortcut.
     */
    disableShortcut(keys: string | string[]): void;
    /**
     * Pause all keyboard shortcuts.
     */
    pauseShortcuts(): void;
    /**
     * Resume all keyboard shortcuts.
     */
    resumeShortcuts(): void;
    /**
     * Register Inertia component.
     */
    inertia(name: string, component: Component | LazyPage): void;
    /**
     * Add a component to one of Nova's slots, such as `login.after` or `header.end`.
     *
     * Components render by priority, lower first, then in the order they were added.
     */
    slot(name: string, component: Component, options?: SlotOptions): void;
    /**
     * Get the components added to the given slot, in the order they render.
     *
     * @internal
     */
    slotComponents(name: string): SlotEntry[];
    /**
     * Replace an Inertia page with the one the callback returns, such as `Nova.UserSecurity`.
     *
     * The callback receives the current page, so it may wrap it, and the replacement
     * keeps the page's layout. Extensions from several tools stack, and take effect
     * on the next visit to the page.
     */
    extendPage(name: string, callback: ExtendPage): void;
    /**
     * Show an error message to the user.
     */
    info(message: string): void;
    /**
     * Show an error message to the user.
     */
    error(message: string): void;
    /**
     * Show a success message to the user.
     */
    success(message: string): void;
    /**
     * Show a warning message to the user.
     */
    warning(message: string): void;
    /**
     * Format a number using numbro.js for consistent number formatting.
     */
    formatNumber(number: number | string, format?: Record<string, any> | string): string;
    /**
     * Log a message to the console with the NOVA prefix
     */
    log(message: any, type?: 'log' | 'debug' | 'info' | 'warn' | 'error'): void;
    /**
     * Log a message to the console in debug mode.
     *
     * @deprecated Use `Nova.$logger.debug()`, `Nova.$logger.warn()` or `Nova.$logger.error()` instead.
     */
    debug(message: any, type?: string): void;
    /**
     * Redirect to login path.
     */
    redirectToLogin(): void;
    /**
     * Visit page using Inertia visit or window.location for remote.
     */
    visit(path: string | {
        url: string;
        remote: boolean;
    }, options?: any): void;
    applyTheme(): void;
    /**
     * Get the page registered under the given name, with its extensions applied.
     *
     * A page that's loaded on its first visit is resolved once it's loaded, and kept from then on.
     */
    protected resolvePage(name: string): Component | Promise<Component>;
    /**
     * Get the page Inertia renders for the given name, with its layout.
     */
    protected preparePage(name: string, page: Component | undefined): Component;
}
