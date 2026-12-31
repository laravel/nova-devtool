import type { LayoutSection } from '../../js/types/layout';
/**
 * Get a section of a page's layout by its type, such as `panels`.
 */
export declare function layoutSection<T extends {
    type: string;
}>(layout: readonly T[] | null | undefined, type: string): T | undefined;
/**
 * Put the given items in the order of the layout. An item that the layout doesn't have, such as a field that only some
 * records show, stays behind the one before it.
 *
 * @param order The names in the layout.
 */
export declare function arrange<T>(items: T[], order?: string[], nameOf?: (item: T) => unknown): T[];
/**
 * Put the given cards in the order of the page's layout, which has a card's `uriKey`, or its component without one.
 */
export declare function arrangeCards<T extends object>(cards: T[], layout: readonly LayoutSection<any>[] | null | undefined): T[];
/**
 * Put the pivot fields of a form in the order of the page's layout.
 */
export declare function arrangePivotFields<T extends {
    attribute: string;
}>(fields: T[], layout: readonly LayoutSection[] | null | undefined): T[];
