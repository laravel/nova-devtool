import type { InertiaComponent } from '../../js/types/inertia';
interface WatchingComponent extends InertiaComponent {
    $watch(source: () => any, callback: (value: any) => void): () => void;
}
/**
 * Determine whether the component's Inertia page holds the given prop, or
 * will hold it once its deferred props load.
 */
export declare function hasPageProp(vm: Pick<InertiaComponent, '$page'>, prop: string): boolean;
/**
 * Wait for a deferred prop of the component's Inertia page to load.
 *
 * Resolves with `null` when the deferred request finishes without it, such
 * as when the request failed.
 *
 * @returns Call `stop` to stop waiting, such as when the component unmounts: the promise then never
 *   settles.
 */
export default function waitForPageProp(vm: WatchingComponent, prop: string): {
    promise: Promise<any>;
    stop: () => void;
};
export {};
