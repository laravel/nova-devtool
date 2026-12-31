import { type Component } from 'vue';
import { type RecordPanel } from '../../vue/util/document';
/**
 * Mark a component as one that reads the attribute.
 */
export declare function readsAttributes<T extends object>(component: T): T;
/**
 * Determine if a component reads the attribute: Nova's own do, and those of packages with a `jsonApi: true` option.
 */
export declare function doesReadAttributes(component: any): boolean;
/**
 * Prepare one of Nova's own field components, which packages may also show with the `field` prop they received.
 */
export declare function defineFieldComponent(component: any): Component;
/**
 * Get the `field` prop for the component with the given name.
 */
export declare function fieldFor(name: string, field: any): any;
/**
 * Get the `panel` prop for the component with the given name.
 */
export declare function panelFor(name: string, panel: RecordPanel): RecordPanel;
