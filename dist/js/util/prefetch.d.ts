/**
 * Get the props that make an Inertia `<Link>` prefetch its page on hover, or
 * none when prefetching is turned off globally (`Nova::withoutPrefetching()`)
 * or for the given resource (`public static $prefetch = false`).
 *
 * @param {string|null} resourceName The URI key of the resource the link opens.
 * @param {boolean} enabled Whether this link may prefetch, such as when the user is authorized to open it. Only `true` allows it.
 * @param {(key: string) => any} [config]
 * @returns {{ prefetch?: string, cacheFor?: string }}
 */
export default function prefetchLink(resourceName: string | null, enabled: boolean, config?: (key: string) => any): {
    prefetch?: string;
    cacheFor?: string;
};
/**
 * Get the props for a menu link: the server decides per menu item, with
 * `MenuItem::prefetch()` and the resource's `$prefetch`.
 *
 * @param {{ prefetch?: boolean }} item
 * @returns {{ prefetch?: string, cacheFor?: string }}
 */
export function prefetchMenuLink(item: {
    prefetch?: boolean;
}, config?: (key: any) => any): {
    prefetch?: string;
    cacheFor?: string;
};
/**
 * Determine if a request with the given method may have changed data, so
 * prefetched pages could be out of date.
 *
 * @param {string|undefined} method
 * @returns {boolean}
 */
export function changesData(method: string | undefined): boolean;
/**
 * How long a prefetched page stays cached. Kept short so a prefetched page
 * doesn't show a record that changed since: Nova also clears the cache after
 * every successful change it sends.
 */
export const PREFETCH_CACHE_FOR: "10s";
