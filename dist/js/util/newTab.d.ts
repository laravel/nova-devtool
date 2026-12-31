/** A record that the global search found. */
interface SearchResult {
    resourceName: string;
    resourceId: string | number;
    linksTo?: string;
}
/**
 * Determine if a click or key press asks for a new tab or window: Cmd/Ctrl,
 * Shift, or the middle mouse button.
 */
export declare function opensInNewTab(event: MouseEvent | KeyboardEvent | null | undefined): boolean;
/**
 * Get the URL of a global search result.
 */
export declare function searchResultUrl(result: SearchResult): string;
/**
 * Encode filter values the way the filter query string holds them.
 */
export declare function encodeFilters(filters: {
    class: string;
    value: unknown;
}[]): string;
/**
 * Get the given URL with the given query string values set.
 */
export declare function withQuery(href: string, query: Record<string, string | number>): string;
export {};
