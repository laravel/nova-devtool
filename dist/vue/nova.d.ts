/**
 * @typedef {import('vue').App} VueApp
 * @typedef {import('vue').Component} VueComponent
 * @typedef {import('vue').DefineComponent} DefineComponent
 * @typedef {import('./util/paletteCommands').PaletteCommand} PaletteCommand
 * @typedef {import('./util/paletteCommands').PaletteContext} PaletteContext
 * @typedef {Object<string, any>} AppConfig
 */
/**
 * @extends {NovaCore<VueApp>}
 */
export default class Nova extends NovaCore<import("vue").App<any>> {
    /**
     * @param {AppConfig} config
     */
    constructor(config: AppConfig);
    /** @private */
    private __componentsRegistered;
    /**
     * The extension callbacks for each global component, keyed by its PascalCase name.
     *
     * @private
     * @type {{[name: string]: Array<(component: VueComponent) => VueComponent>}}
     */
    private componentExtensions;
    /** @type {import('pinia').Pinia} */
    pinia: import("pinia").Pinia;
    /** @protected */
    protected mountTo: HTMLElement;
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
     * Register a custom Vue component.
     *
     * @param {string} name
     * @param {VueComponent|DefineComponent} component
     */
    component(name: string, component: VueComponent | DefineComponent): void;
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
     * Replace every registration of the given global component.
     *
     * @private
     * @param {string} key
     * @param {(component: VueComponent) => VueComponent} replace
     * @returns {boolean}
     */
    private replaceComponent;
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
}
export type VueApp = import("vue").App;
export type VueComponent = import("vue").Component;
export type DefineComponent = import("vue").DefineComponent;
export type PaletteCommand = import("./util/paletteCommands").PaletteCommand;
export type PaletteContext = import("./util/paletteCommands").PaletteContext;
export type AppConfig = {
    [x: string]: any;
};
import NovaCore from '../js/nova';
import { useNovaStore } from './store';
import { useNotificationsStore } from './store';
import { useFilterStore } from './store';
