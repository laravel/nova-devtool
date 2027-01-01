import NovaCore from '../js/nova';
import { useFilterStore, useNotificationsStore, useNovaStore } from './store';
import { type Pinia } from 'pinia';
import type { App, Component, DefineComponent } from 'vue';
import type { PaletteCommand, PaletteContext } from '../vue/util/paletteCommands';
export type VueApp = App;
export type VueComponent = Component;
export type AppConfig = Record<string, any>;
export type { DefineComponent, PaletteCommand, PaletteContext };
type ExtendComponent = (component: VueComponent) => VueComponent;
export default class Nova extends NovaCore<VueApp> {
    private __componentsRegistered;
    /** The extension callbacks for each global component, keyed by its PascalCase name. */
    private componentExtensions;
    pinia: Pinia;
    protected mountTo: HTMLElement;
    constructor(config: AppConfig);
    /**
     * Execute all of the booting callbacks.
     */
    boot(): void;
    countdown(): void;
    /**
     * Register a command for the search palette's `/` menu. Returns a function
     * that unregisters it. Registering an existing key replaces that command.
     */
    paletteCommand(command: PaletteCommand): () => void;
    /**
     * Register several commands for the search palette's `/` menu. Returns a
     * function that unregisters them.
     */
    paletteCommands(commands: PaletteCommand[]): () => void;
    /**
     * Define the filter store for each resource.
     */
    private registerFilterStores;
    /**
     * Get Nova's main store: the current user, menus, breadcrumbs and query
     * string.
     */
    useNovaStore(): ReturnType<typeof useNovaStore>;
    /**
     * Get the store for Nova's notifications.
     */
    useNotificationsStore(): ReturnType<typeof useNotificationsStore>;
    /**
     * Get the filter store for a resource's index, named by its URI key.
     */
    useFilterStore(name: string): ReturnType<typeof useFilterStore>;
    /**
     * Register a custom Vue component.
     */
    component(name: string, component: VueComponent | DefineComponent): void;
    /**
     * Replace a global component with the one the callback returns.
     *
     * The callback receives the current component, so it may wrap it. Extensions
     * from several tools stack. This depends on Nova's internal components, which
     * may change between releases: prefer slots, cards, fields and tools.
     */
    extendComponent(name: string, callback: ExtendComponent): void;
    /**
     * Replace every registration of the given global component.
     */
    private replaceComponent;
    /**
     * Find a registered component by its name, the way Vue resolves it.
     *
     * @internal
     */
    findComponent(name: string): VueComponent | undefined;
    /**
     * Check if custom Vue component exists.
     */
    hasComponent(name: string): boolean;
}
