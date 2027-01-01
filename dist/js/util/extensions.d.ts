/**
 * The priority of a slot component registered without one. Lower priorities render first.
 */
export declare const DEFAULT_SLOT_PRIORITY = 100;
/** A component of the framework that Nova's interface uses, which this module doesn't know. */
export type Component = any;
export interface SlotOptions {
    priority?: number;
}
export interface SlotEntry {
    key: number;
    component: Component;
    priority: number;
}
type Prepare = (component: Component) => Component;
/**
 * The slot components Nova's optional entries (such as `plugins/saved-lens/index.ts`) define, which run before Nova is
 * created.
 */
declare const definedSlots: [
    name: string,
    component: Component,
    options?: SlotOptions
][];
/**
 * Add a component to a slot of the Nova instance that's created next.
 */
export declare function defineSlot(name: string, component: Component, options?: SlotOptions): void;
/**
 * Get the slot components Nova's optional entries have defined, as the arguments of `Nova.slot()`.
 */
export declare function slotsDefinedByEntries(): typeof definedSlots;
/**
 * Define global components for the Nova instance that's created next, such as the component of a resource tool.
 */
export declare function defineComponents(components: Record<string, Component>): void;
/**
 * Get the global components Nova's optional entries have defined.
 */
export declare function componentsDefinedByEntries(): Record<string, Component>;
/**
 * Create the registry of the components added to Nova's slots.
 *
 * @param slots Where they're kept. The interface may pass an object that it can observe, so a
 *   slot already on the page renders a component added later.
 */
export declare function createSlotRegistry(slots?: Record<string, SlotEntry[]>, prepare?: Prepare): {
    add(name: string, component: Component, { priority }?: SlotOptions): void;
    get(name: string): SlotEntry[];
};
/**
 * Get the name a global component is registered under, the way Vue resolves it.
 */
export declare function componentKey(name: string): string;
/**
 * Pass the component through each extension callback in turn.
 */
export declare function applyComponentExtensions<T>(component: T, callbacks: ((component: T) => T | null | void)[], prepare?: (component: T) => T): T;
/**
 * Pass the page through each extension callback in turn, keeping its layout.
 */
export declare function applyPageExtensions(page: Component, callbacks: ((page: Component) => Component)[], prepare?: Prepare): Component;
export {};
