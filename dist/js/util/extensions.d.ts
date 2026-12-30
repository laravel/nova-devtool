/**
 * Add a component to a slot of the Nova instance that's created next.
 *
 * @param {string} name
 * @param {object|Function} component
 * @param {{ priority?: number }} [options]
 */
export function defineSlot(name: string, component: object | Function, options?: {
    priority?: number;
}): void;
/**
 * Get the slot components Nova's optional entries have defined, as the arguments of `Nova.slot()`.
 */
export function slotsDefinedByEntries(): [name: string, component: any, options: {
    priority?: number;
}][];
/**
 * Define global components for the Nova instance that's created next, such as the component of a resource tool.
 *
 * @param {{[name: string]: object}} components
 */
export function defineComponents(components: {
    [name: string]: object;
}): void;
/**
 * Get the global components Nova's optional entries have defined.
 *
 * @returns {{[name: string]: object}}
 */
export function componentsDefinedByEntries(): {
    [name: string]: object;
};
/**
 * Create the registry of the components added to Nova's slots.
 *
 * @param {{[name: string]: SlotEntry[]}} [slots] Where they're kept. The interface may pass an object that it can observe, so a
 *   slot already on the page renders a component added later.
 * @param {(component: object) => object} [prepare]
 */
export function createSlotRegistry(slots?: {
    [name: string]: SlotEntry[];
}, prepare?: (component: object) => object): {
    /**
     * @param {string} name
     * @param {object|Function} component
     * @param {{ priority?: number }} [options]
     */
    add(name: string, component: object | Function, { priority }?: {
        priority?: number;
    }): void;
    /**
     * @param {string} name
     * @returns {SlotEntry[]}
     */
    get(name: string): SlotEntry[];
};
/**
 * Get the name a global component is registered under, the way Vue resolves it.
 *
 * @param {string} name
 * @returns {string}
 */
export function componentKey(name: string): string;
/**
 * Pass the component through each extension callback in turn.
 *
 * @param {object} component
 * @param {Array<(component: object) => object>} callbacks
 * @param {(component: object) => object} [prepare]
 * @returns {object}
 */
export function applyComponentExtensions(component: object, callbacks: Array<(component: object) => object>, prepare?: (component: object) => object): object;
/**
 * Pass the page through each extension callback in turn, keeping its layout.
 *
 * @param {object} page
 * @param {Array<(page: object) => object>} callbacks
 * @param {(page: object) => object} [prepare]
 * @returns {object}
 */
export function applyPageExtensions(page: object, callbacks: Array<(page: object) => object>, prepare?: (page: object) => object): object;
/**
 * The priority of a slot component registered without one. Lower priorities render first.
 */
export const DEFAULT_SLOT_PRIORITY: 100;
export type SlotEntry = {
    key: number;
    component: object;
    priority: number;
};
