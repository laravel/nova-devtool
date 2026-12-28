/**
 * Determine whether the component's Inertia page holds the given prop, or
 * will hold it once its deferred props load.
 *
 * @param {import('vue').ComponentPublicInstance} vm
 * @param {string} prop
 * @returns {boolean}
 */
export function hasPageProp(vm: import("vue").ComponentPublicInstance, prop: string): boolean;
/**
 * Wait for a deferred prop of the component's Inertia page to load.
 *
 * Resolves with `null` when the deferred request finishes without it, such
 * as when the request failed.
 *
 * @param {import('vue').ComponentPublicInstance} vm
 * @param {string} prop
 * @returns {{ promise: Promise<any>, stop: () => void }} Call `stop` to stop
 *   waiting, such as when the component unmounts: the promise then never
 *   settles.
 */
export default function waitForPageProp(vm: import("vue").ComponentPublicInstance, prop: string): {
    promise: Promise<any>;
    stop: () => void;
};
