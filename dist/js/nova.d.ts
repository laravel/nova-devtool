/**
 * @typedef {import('vue').App} VueApp
 * @typedef {import('vue').Component} VueComponent
 * @typedef {import('vue').DefineComponent} DefineComponent
 * @typedef {import('./bootstrap/http').HttpInstance} HttpInstance
 * @typedef {import('./bootstrap/http').HttpRequestConfig} HttpRequestConfig
 * @typedef {import('./bootstrap/http').HttpResponse} HttpResponse
 * @typedef {import('./util/paletteCommands').PaletteCommand} PaletteCommand
 * @typedef {import('./util/paletteCommands').PaletteContext} PaletteContext
 * @typedef {Object<string, any>} AppConfig
 * @typedef {import('./util/FormValidation').Form} Form
 * @typedef {(app: VueApp, store?: object) => void} BootingCallback
 * @typedef {(app: VueApp, store?: object) => void} BootedCallback
 */
export default class Nova {
    /**
     * @param {AppConfig} config
     */
    constructor(config: AppConfig);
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
     * @type {{[key: string]: VueComponent|DefineComponent|LazyPage}}
     */
    protected pages: {
        [key: string]: VueComponent | DefineComponent | LazyPage;
    };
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
    public $progress: any;
    /** @public */
    public $logger: any;
    /** @public */
    public $router: import("@inertiajs/core").Router;
    /** @private */
    private __started;
    /** @private */
    private __booted;
    /** @private */
    private __liftOff;
    /** @private */
    private __componentsRegistered;
    /** @private */
    private slotRegistry;
    /**
     * The extension callbacks for each global component, keyed by its PascalCase name.
     *
     * @private
     * @type {{[name: string]: Array<(component: VueComponent) => VueComponent>}}
     */
    private componentExtensions;
    /**
     * @private
     * @type {{[name: string]: Array<(page: VueComponent) => VueComponent>}}
     */
    private pageExtensions;
    /**
     * The extended pages, kept until the page or its extensions change.
     *
     * @private
     * @type {{[name: string]: { base: VueComponent, count: number, page: VueComponent }}}
     */
    private extendedPages;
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
     * Execute all of the booting callbacks.
     */
    boot(): void;
    /** @type {import('pinia').Pinia} */
    pinia: import("pinia").Pinia;
    countdown(): void;
    /** @protected */
    protected mountTo: HTMLElement;
    app: import("vue").App<Element>;
    /**
     * Start the Nova app by calling each of the tool's callbacks and then creating
     * the underlying Vue instance.
     */
    liftOff(): void;
    /** @private */
    private notificationPolling;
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
     * Register a command for the search palette's `/` menu. Returns a function
     * that unregisters it. Registering an existing key replaces that command.
     *
     * @param {PaletteCommand} command
     * @returns {() => void}
     */
    paletteCommand(command: PaletteCommand): () => void;
    /**
     * Register several commands for the search palette's `/` menu. Returns a
     * function that unregisters them.
     *
     * @param {PaletteCommand[]} commands
     * @returns {() => void}
     */
    paletteCommands(commands: PaletteCommand[]): () => void;
    /**
     * Pause all keyboard shortcuts.
     */
    pauseShortcuts(): void;
    /**
     * Resume all keyboard shortcuts.
     */
    resumeShortcuts(): void;
    /**
     * Define the filter store for each resource.
     *
     * @private
     */
    private registerFilterStores;
    /**
     * Get Nova's main store: the current user, menus, breadcrumbs and query
     * string.
     *
     * @returns {ReturnType<typeof useNovaStore>}
     */
    useNovaStore(): ReturnType<typeof useNovaStore>;
    /**
     * Get the store for Nova's notifications.
     *
     * @returns {ReturnType<typeof useNotificationsStore>}
     */
    useNotificationsStore(): ReturnType<typeof useNotificationsStore>;
    /**
     * Get the filter store for a resource's index, named by its URI key.
     *
     * @param {string} name
     * @returns {ReturnType<typeof useFilterStore>}
     */
    useFilterStore(name: string): ReturnType<typeof useFilterStore>;
    /**
     * Register Inertia component.
     *
     * @param {string} name
     * @param {VueComponent|DefineComponent} component
     */
    inertia(name: string, component: VueComponent | DefineComponent): void;
    /**
     * Register a custom Vue component.
     *
     * @param {string} name
     * @param {VueComponent|DefineComponent} component
     */
    component(name: string, component: VueComponent | DefineComponent): void;
    /**
     * Add a component to one of Nova's slots, such as `login.after` or `header.end`.
     *
     * Components render by priority, lower first, then in the order they were added.
     *
     * @param {string} name
     * @param {VueComponent|DefineComponent} component
     * @param {{ priority?: number }} [options]
     */
    slot(name: string, component: VueComponent | DefineComponent, options?: {
        priority?: number;
    }): void;
    /**
     * Get the components added to the given slot, in the order they render.
     *
     * @internal
     * @param {string} name
     * @returns {Array<{ key: number, component: VueComponent, priority: number }>}
     */
    slotComponents(name: string): Array<{
        key: number;
        component: VueComponent;
        priority: number;
    }>;
    /**
     * Replace a global component with the one the callback returns.
     *
     * The callback receives the current component, so it may wrap it. Extensions
     * from several tools stack. This depends on Nova's internal components, which
     * may change between releases: prefer slots, cards, fields and tools.
     *
     * @param {string} name
     * @param {(component: VueComponent) => VueComponent} callback
     */
    extendComponent(name: string, callback: (component: VueComponent) => VueComponent): void;
    /**
     * Replace an Inertia page with the one the callback returns, such as `Nova.UserSecurity`.
     *
     * The callback receives the current page, so it may wrap it, and the replacement
     * keeps the page's layout. Extensions from several tools stack, and take effect
     * on the next visit to the page.
     *
     * @param {string} name
     * @param {(page: VueComponent) => VueComponent} callback
     */
    extendPage(name: string, callback: (page: VueComponent) => VueComponent): void;
    /**
     * Replace every registration of the given global component.
     *
     * @private
     * @param {string} key
     * @param {(component: VueComponent) => VueComponent} replace
     * @returns {boolean}
     */
    private replaceComponent;
    /**
     * Get the page registered under the given name, with its extensions applied.
     *
     * A page that's loaded on its first visit is resolved once it's loaded, and kept from then on.
     *
     * @private
     * @param {string} name
     * @returns {VueComponent|undefined|Promise<VueComponent|undefined>}
     */
    private resolvePage;
    /**
     * Get the page Inertia renders for the given name, with its layout.
     *
     * @private
     * @param {string} name
     * @param {VueComponent|undefined} page
     * @returns {VueComponent}
     */
    private preparePage;
    /**
     * Find a registered component by its name, the way Vue resolves it.
     *
     * @internal
     * @param {string} name
     * @returns {VueComponent|undefined}
     */
    findComponent(name: string): VueComponent | undefined;
    /**
     * Check if custom Vue component exists.
     *
     * @param {string} name
     * @returns {boolean}
     */
    hasComponent(name: string): boolean;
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
}
export type VueApp = import("vue").App;
export type VueComponent = import("vue").Component;
export type DefineComponent = import("vue").DefineComponent;
export type HttpInstance = import("./bootstrap/http").HttpInstance;
export type HttpRequestConfig = import("./bootstrap/http").HttpRequestConfig;
export type HttpResponse = import("./bootstrap/http").HttpResponse;
export type PaletteCommand = import("./util/paletteCommands").PaletteCommand;
export type PaletteContext = import("./util/paletteCommands").PaletteContext;
export type AppConfig = {
    [x: string]: any;
};
export type Form = import("./util/FormValidation").Form;
export type BootingCallback = (app: VueApp, store?: object) => void;
export type BootedCallback = (app: VueApp, store?: object) => void;
import { useNovaStore } from './store';
import { useNotificationsStore } from './store';
import { useFilterStore } from './store';
