/**
 * @typedef {any} Component A component of the framework that Nova's interface uses.
 * @typedef {import('./bootstrap/http').HttpInstance} HttpInstance
 * @typedef {import('./bootstrap/http').HttpRequestConfig} HttpRequestConfig
 * @typedef {import('./bootstrap/http').HttpResponse} HttpResponse
 * @typedef {Object<string, any>} AppConfig
 * @typedef {(app: any, store?: object) => void} BootingCallback
 * @typedef {(app: any, store?: object) => void} BootedCallback
 */
/**
 * The parts of the global `Nova` object that don't depend on a framework: its config, HTTP client, events, shortcuts,
 * toasts, pages and slots.
 */
export default class Nova {
    /**
     * @param {AppConfig} config
     * @param {{
     *   pages: {[name: string]: Component|LazyPage},
     *   layout: Component,
     *   errorPage: Component,
     *   loadingPage: Component,
     *   unknownPage?: Component,
     *   toast: Function,
     *   slots?: object,
     *   prepareComponent?: (component: Component) => Component,
     * }} options What the interface shows. `unknownPage` is for one that wasn't registered, instead of the error page. `toast` is Sonner's function, from the package for its framework.
     */
    constructor(config: AppConfig, { pages, layout, errorPage, loadingPage, unknownPage, toast, slots, prepareComponent, }: {
        pages: {
            [name: string]: Component | LazyPage;
        };
        layout: Component;
        errorPage: Component;
        loadingPage: Component;
        unknownPage?: Component;
        toast: Function;
        slots?: object;
        prepareComponent?: (component: Component) => Component;
    });
    /**
     * @protected
     * @type {Array<BootingCallback>}
     */
    protected bootingCallbacks: Array<BootingCallback>;
    /**
     * @protected
     * @type {Array<BootedCallback>}
     */
    protected bootedCallbacks: Array<BootedCallback>;
    /** @readonly */
    readonly appConfig: {
        [x: string]: any;
    };
    /**
     * @private
     * @type {boolean}
     */
    private useShortcuts;
    /**
     * @protected
     * @type {{[key: string]: Component|LazyPage}}
     */
    protected pages: {
        [key: string]: Component | LazyPage;
    };
    /** @protected */
    protected layout: any;
    /** @protected */
    protected errorPage: any;
    /** @protected */
    protected loadingPage: any;
    /** @protected */
    protected unknownPage: any;
    /** @protected */
    protected prepareComponent: (component: Component) => Component;
    /**
     * toastedjs's API on top of Sonner. Prefer `Nova.success()`, `Nova.error()`, `Nova.info()` and `Nova.warning()`.
     *
     * @protected
     */
    protected $toasted: {
        global: {};
        show(message: string, options?: object): {
            goAway: (delay?: number) => number;
        };
        success(message: any, options?: {}): {
            goAway: (delay?: number) => number;
        };
        error(message: any, options?: {}): {
            goAway: (delay?: number) => number;
        };
        info(message: any, options?: {}): {
            goAway: (delay?: number) => number;
        };
        warning(message: any, options?: {}): {
            goAway: (delay?: number) => number;
        };
        register(name: any, message: any, options?: {}): void;
        clear(): void;
    };
    /** @public */
    public $progress: {
        start: () => void;
        done: () => void;
        set: (n: number) => void;
        inc: (amount?: number) => void;
        isStarted: () => boolean;
        remove: () => void;
        readonly status: number | null;
    };
    /** @public */
    public $logger: {
        debug: (...messages: any[]) => void;
        warn: (...messages: any[]) => void;
        error: (...messages: any[]) => void;
        deprecated: (feature: string, options?: {
            since?: string;
            use?: string;
            removedIn?: string;
        }) => void;
    };
    /** @public */
    public $router: import("@inertiajs/core").Router;
    /** @private */
    private __started;
    /** @private */
    private __booted;
    /** @private */
    private __liftOff;
    /** @private */
    private slotRegistry;
    /**
     * @private
     * @type {{[name: string]: Array<(page: Component) => Component>}}
     */
    private pageExtensions;
    /**
     * The extended pages, kept until the page or its extensions change.
     *
     * @private
     * @type {{[name: string]: { base: Component, count: number, page: Component }}}
     */
    private extendedPages;
    /**
     * Create the application, with Inertia.
     *
     * @abstract
     */
    countdown(): void;
    /**
     * Execute the booting callbacks and show the application, once it's created and Nova has lifted off.
     *
     * @abstract
     */
    boot(): void;
    /**
     * Listen for keyboard shortcuts, except while they're paused.
     *
     * @protected
     */
    protected setupShortcuts(): void;
    /**
     * Start the Nova app by calling each of the tool's callbacks and then creating
     * the underlying application.
     */
    liftOff(): void;
    /** @private */
    private notificationPolling;
    /**
     * Register booting callback to be called before Nova starts. This is used to bootstrap
     * addons, tools, custom fields, or anything else Nova needs
     *
     * @param {BootingCallback} callback
     */
    booting(callback: BootingCallback): void;
    /**
     * Register booted callback to be called before Nova starts. This is used to bootstrap
     * addons, tools, custom fields, or anything else Nova needs
     *
     * @param {BootedCallback} callback
     */
    booted(callback: BootedCallback): void;
    /**
     * Return configuration value from a key.
     *
     * @param  {string} key
     * @returns {any}
     */
    config(key: string): any;
    /**
     * Return a form object configured with Nova's HTTP client.
     *
     * @param {{[key: string]: any}} data
     * @returns {Form}
     */
    form(data: {
        [key: string]: any;
    }): Form;
    /**
     * Return an HTTP client configured to make requests to Nova's API and
     * handle certain response codes. It runs on Inertia's HTTP client and
     * offers the commonly used parts of axios' API.
     *
     * @overload
     * @param {null} [options]
     * @returns {HttpInstance}
     */
    request(options?: null): HttpInstance;
    /**
     * @overload
     * @param {HttpRequestConfig} options
     * @returns {Promise<HttpResponse>}
     */
    request(options: HttpRequestConfig): Promise<HttpResponse>;
    /**
     * Get the URL from base Nova prefix.
     *
     * @param {string} path
     * @param {any} [parameters]
     * @returns {string}
     */
    url(path: string, parameters?: any): string;
    /**
     * @returns {boolean}
     */
    hasSecurityFeatures(): boolean;
    /**
     * Register a listener on Nova's built-in event bus
     *
     * @param {string} name
     * @param {Function} callback
     * @param {any} ctx
     */
    $on(...args: any[]): void;
    /**
     * Register a one-time listener on the event bus
     *
     * @param {string} name
     * @param {Function} callback
     * @param {any} ctx
     */
    $once(...args: any[]): void;
    /**
     * Unregister an listener on the event bus
     *
     * @param {string} name
     * @param {Function} callback
     */
    $off(...args: any[]): void;
    /**
     * Emit an event on the event bus
     *
     * @param {string} name
     */
    $emit(...args: any[]): void;
    /**
     * Determine if Nova is missing the requested resource with the given uri key
     *
     * @param {string} uriKey
     * @returns {boolean}
     */
    missingResource(uriKey: string): boolean;
    /**
     * Register a keyboard shortcut.
     *
     * @param {string|string[]} keys
     * @param {(event: KeyboardEvent, combo: string) => any} callback
     */
    addShortcut(keys: string | string[], callback: (event: KeyboardEvent, combo: string) => any): void;
    /**
     * Unbind a keyboard shortcut.
     *
     * @param {string|string[]} keys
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
     *
     * @param {string} name
     * @param {Component} component
     */
    inertia(name: string, component: Component): void;
    /**
     * Add a component to one of Nova's slots, such as `login.after` or `header.end`.
     *
     * Components render by priority, lower first, then in the order they were added.
     *
     * @param {string} name
     * @param {Component} component
     * @param {{ priority?: number }} [options]
     */
    slot(name: string, component: Component, options?: {
        priority?: number;
    }): void;
    /**
     * Get the components added to the given slot, in the order they render.
     *
     * @internal
     * @param {string} name
     * @returns {Array<{ key: number, component: Component, priority: number }>}
     */
    slotComponents(name: string): Array<{
        key: number;
        component: Component;
        priority: number;
    }>;
    /**
     * Replace an Inertia page with the one the callback returns, such as `Nova.UserSecurity`.
     *
     * The callback receives the current page, so it may wrap it, and the replacement
     * keeps the page's layout. Extensions from several tools stack, and take effect
     * on the next visit to the page.
     *
     * @param {string} name
     * @param {(page: Component) => Component} callback
     */
    extendPage(name: string, callback: (page: Component) => Component): void;
    /**
     * Show an error message to the user.
     *
     * @param {string} message
     */
    info(message: string): void;
    /**
     * Show an error message to the user.
     *
     * @param {string} message
     */
    error(message: string): void;
    /**
     * Show a success message to the user.
     *
     * @param {string} message
     */
    success(message: string): void;
    /**
     * Show a warning message to the user.
     *
     * @param {string} message
     */
    warning(message: string): void;
    /**
     * Format a number using numbro.js for consistent number formatting.
     *
     * @param {number} number
     * @param {Object|string} format
     * @returns {string}
     */
    formatNumber(number: number, format: any | string): string;
    /**
     * Log a message to the console with the NOVA prefix
     *
     * @param {string} message
     * @param {string} [type=log]
     */
    log(message: string, type?: string): void;
    /**
     * Log a message to the console in debug mode.
     *
     * @deprecated Use `Nova.$logger.debug()`, `Nova.$logger.warn()` or `Nova.$logger.error()` instead.
     *
     * @param {any} message
     * @param {string} [type=log]
     */
    debug(message: any, type?: string): void;
    /**
     * Redirect to login path.
     */
    redirectToLogin(): void;
    /**
     * Visit page using Inertia visit or window.location for remote.
     *
     * @param {{url: string, remote: boolean} | string} path
     * @param {any} [options={}]
     */
    visit(path: {
        url: string;
        remote: boolean;
    } | string, options?: any): void;
    applyTheme(): void;
    /**
     * Get the page registered under the given name, with its extensions applied.
     *
     * A page that's loaded on its first visit is resolved once it's loaded, and kept from then on.
     *
     * @private
     * @param {string} name
     * @returns {Component|undefined|Promise<Component|undefined>}
     */
    private resolvePage;
    /**
     * Get the page Inertia renders for the given name, with its layout.
     *
     * @private
     * @param {string} name
     * @param {Component|undefined} page
     * @returns {Component}
     */
    private preparePage;
}
/**
 * A component of the framework that Nova's interface uses.
 */
export type Component = any;
export type HttpInstance = import("./bootstrap/http").HttpInstance;
export type HttpRequestConfig = import("./bootstrap/http").HttpRequestConfig;
export type HttpResponse = import("./bootstrap/http").HttpResponse;
export type AppConfig = {
    [x: string]: any;
};
export type BootingCallback = (app: any, store?: object) => void;
export type BootedCallback = (app: any, store?: object) => void;
import { LazyPage } from '../js/util/lazyPage';
import { Form } from '../js/util/FormValidation';
