import type { MenuItem } from '../../js/types/menu';
/** A page that a user can go to from Nova's menus. */
export interface MenuPage {
    name: string;
    /** The sections and groups it is in. */
    trail: string[];
    path: string;
    external: boolean;
    target: string | null;
}
/**
 * Flatten Nova's main menu into the pages a user can go to: every section and
 * item with a GET link, labelled with the sections and groups it is in.
 */
export declare function menuPages(menu: MenuItem[] | null | undefined, trail?: string[]): MenuPage[];
/**
 * Score how well a query matches a text, loosely: higher is better, `null`
 * when it doesn't match. A match at the start of the text beats one at the
 * start of a word, which beats one inside a word, which beats the query's
 * characters appearing in order ("pst" in "Post Stats").
 */
export declare function matchScore(query: string, text: string | null | undefined): number | null;
/**
 * List each URL once, keeping the first page with it: a page may be in both
 * the main and user menus.
 */
export declare function uniquePages(pages: MenuPage[]): MenuPage[];
/**
 * Get the pages matching a query, best first. A page listed under several
 * names is found by each of them, and returned once, as its best match.
 */
export declare function matchPages(pages: MenuPage[], query: string, limit?: number): MenuPage[];
