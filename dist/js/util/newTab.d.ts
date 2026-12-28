/**
 * Determine if a click or key press asks for a new tab or window: Cmd/Ctrl,
 * Shift, or the middle mouse button.
 *
 * @param {MouseEvent|KeyboardEvent|null|undefined} event
 * @returns {boolean}
 */
export function opensInNewTab(event: MouseEvent | KeyboardEvent | null | undefined): boolean;
/**
 * Get the URL of a global search result.
 *
 * @param {{resourceName: string, resourceId: string|number, linksTo?: string}} result
 * @returns {string}
 */
export function searchResultUrl(result: {
    resourceName: string;
    resourceId: string | number;
    linksTo?: string;
}): string;
/**
 * Encode filter values the way the filter query string holds them.
 *
 * @param {Array<{class: string, value: any}>} filters
 * @returns {string}
 */
export function encodeFilters(filters: Array<{
    class: string;
    value: any;
}>): string;
/**
 * Get the given URL with the given query string values set.
 *
 * @param {string} href
 * @param {Record<string, string|number>} query
 * @returns {string}
 */
export function withQuery(href: string, query: Record<string, string | number>): string;
