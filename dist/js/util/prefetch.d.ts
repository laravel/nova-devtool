type ReadConfig = (key: string) => any;
/** The props of Inertia's `<Link>`. */
export interface PrefetchProps {
    prefetch?: 'hover';
    cacheFor?: string;
}
/**
 * How long a prefetched page stays cached. Kept short so a prefetched page
 * doesn't show a record that changed since: Nova also clears the cache after
 * every successful change it sends.
 */
export declare const PREFETCH_CACHE_FOR = "10s";
/**
 * Get the props that make an Inertia `<Link>` prefetch its page on hover, or
 * none when prefetching is turned off globally (`Nova::withoutPrefetching()`)
 * or for the given resource (`public static $prefetch = false`).
 *
 * @param resourceName The URI key of the resource the link opens.
 * @param enabled Whether this link may prefetch, such as when the user is authorized to open it. Only `true` allows it.
 */
export default function prefetchLink(resourceName: string | null, enabled: boolean, config?: ReadConfig): PrefetchProps;
/**
 * Get the props for a menu link: the server decides per menu item, with
 * `MenuItem::prefetch()` and the resource's `$prefetch`.
 */
export declare function prefetchMenuLink(item: {
    prefetch?: boolean;
} | null | undefined, config?: ReadConfig): PrefetchProps;
/**
 * Determine if a request with the given method may have changed data, so
 * prefetched pages could be out of date.
 */
export declare function changesData(method?: string): boolean;
export {};
