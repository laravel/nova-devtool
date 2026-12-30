/**
 * Mark a component as one that reads the attribute.
 *
 * @template T
 * @param {T} component
 * @returns {T}
 */
export function readsAttributes<T>(component: T): T;
/**
 * Determine if a component reads the attribute: Nova's own do, and those of packages with a `jsonApi: true` option.
 *
 * @param {any} component
 * @returns {boolean}
 */
export function doesReadAttributes(component: any): boolean;
/**
 * Prepare one of Nova's own field components, which packages may also show with the `field` prop they received.
 *
 * @param {object} component
 * @returns {object}
 */
export function defineFieldComponent(component: object): object;
/**
 * Get the `field` prop for the component with the given name.
 *
 * @param {string} name
 * @param {any} field
 * @returns {any}
 */
export function fieldFor(name: string, field: any): any;
/**
 * Get the `panel` prop for the component with the given name.
 *
 * @param {string} name
 * @param {object} panel
 * @returns {object}
 */
export function panelFor(name: string, panel: object): object;
