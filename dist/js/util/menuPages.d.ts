/**
 * Flatten Nova's main menu into the pages a user can go to: every section and
 * item with a GET link, labelled with the sections and groups it is in.
 *
 * @param {Array<object>} menu
 * @param {Array<string>} [trail]
 * @returns {Array<{name: string, trail: Array<string>, path: string, external: boolean, target: string|null}>}
 */
export function menuPages(menu: Array<object>, trail?: Array<string>): Array<{
    name: string;
    trail: Array<string>;
    path: string;
    external: boolean;
    target: string | null;
}>;
/**
 * Score how well a query matches a text, loosely: higher is better, `null`
 * when it doesn't match. A match at the start of the text beats one at the
 * start of a word, which beats one inside a word, which beats the query's
 * characters appearing in order ("pst" in "Post Stats").
 *
 * @param {string} query
 * @param {string} text
 * @returns {number|null}
 */
export function matchScore(query: string, text: string): number | null;
/**
 * List each URL once, keeping the first page with it: a page may be in both
 * the main and user menus.
 *
 * @param {ReturnType<typeof menuPages>} pages
 */
export function uniquePages(pages: ReturnType<typeof menuPages>): {
    name: string;
    trail: Array<string>;
    path: string;
    external: boolean;
    target: string | null;
}[];
/**
 * Get the pages matching a query, best first. A page listed under several
 * names is found by each of them, and returned once, as its best match.
 *
 * @param {ReturnType<typeof menuPages>} pages
 * @param {string} query
 * @param {number} [limit]
 */
export function matchPages(pages: ReturnType<typeof menuPages>, query: string, limit?: number): {
    name: string;
    trail: Array<string>;
    path: string;
    external: boolean;
    target: string | null;
}[];
