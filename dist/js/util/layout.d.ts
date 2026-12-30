/**
 * Get a section of a page's layout by its type, such as `panels`.
 *
 * @param {object[]|undefined} layout
 * @param {string} type
 * @returns {object|undefined}
 */
export function layoutSection(layout: object[] | undefined, type: string): object | undefined;
/**
 * Put the given items in the order of the layout. An item that the layout doesn't have, such as a field that only some
 * records show, stays behind the one before it.
 *
 * @template T
 * @param {T[]} items
 * @param {string[]} [order] The names in the layout.
 * @param {(item: T) => string} [nameOf]
 * @returns {T[]}
 */
export function arrange<T>(items: T[], order?: string[], nameOf?: (item: T) => string): T[];
/**
 * Put the given cards in the order of the page's layout, which has a card's `uriKey`, or its component without one.
 *
 * @param {object[]} cards
 * @param {object[]|undefined} layout
 * @returns {object[]}
 */
export function arrangeCards(cards: object[], layout: object[] | undefined): object[];
/**
 * Put the pivot fields of a form in the order of the page's layout.
 *
 * @param {object[]} fields
 * @param {object[]|undefined} layout
 * @returns {object[]}
 */
export function arrangePivotFields(fields: object[], layout: object[] | undefined): object[];
