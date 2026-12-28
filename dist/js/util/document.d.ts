/**
 * Determine if the given field is an attribute, and not the `field` prop that components of packages receive.
 *
 * @param {any} field
 * @returns {boolean}
 */
export function isAttribute(field: any): boolean;
/**
 * Get what the component of the given field needs, such as `textAlign`: both kinds of fields have it, and so does an
 * element that isn't a field.
 *
 * @param {any} field
 * @returns {object}
 */
export function fieldProps(field: any): object;
/**
 * Get the name of the component that shows the given field, such as `detail-text-field`.
 *
 * @param {string} type
 * @param {any} field
 * @returns {string}
 */
export function fieldComponent(type: string, field: any): string;
/**
 * Get the attribute of the given `field` prop, such as when a package shows one of Nova's own field components.
 *
 * @param {any} field
 * @returns {Attribute}
 */
export function toAttribute(field: any): Attribute;
/**
 * Get the `field` prop for the component of a package, with the names that fields had before Nova 6.
 *
 * @param {any} attribute
 * @returns {object}
 */
export function toLegacyField(attribute: any): object;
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
/**
 * Read the document of an index, a relationship index or a lens.
 *
 * @param {object|null} document
 * @param {string[]} [columns] The names of the columns in the page's layout, in their order.
 * @returns {object|null}
 */
export function readIndex(document: object | null, columns?: string[]): object | null;
/**
 * Read the document of a record: its detail view, preview or peek.
 *
 * On a page, the panels are in the page's layout. A response of `/nova-api` has its own ones.
 *
 * @param {object} document
 * @param {object[]} [layoutPanels] The panels in the page's layout.
 * @returns {{ title: string, panels: object[], resource: object }}
 */
export function readRecord(document: object, layoutPanels?: object[]): {
    title: string;
    panels: object[];
    resource: object;
};
/**
 * Get a panel with its fields for the component of a package.
 *
 * @param {object} panel
 * @returns {object}
 */
export function toLegacyPanel(panel: object): object;
/**
 * Get a section of a page's layout by its type, such as `panels`.
 *
 * @param {object[]|undefined} layout
 * @param {string} type
 * @returns {object|undefined}
 */
export function layoutSection(layout: object[] | undefined, type: string): object | undefined;
/**
 * Get the layout of the record in one of the relationships of the given section, such as a `HasOne`: its panels, and the
 * relationships in them.
 *
 * @param {object|undefined} section The `panels` section of the page, or the layout of another related record.
 * @param {string} viaRelationship
 * @returns {{ relationship: string, panels: object[], relationships?: object }|undefined}
 */
export function relatedRecordLayout(section: object | undefined, viaRelationship: string): {
    relationship: string;
    panels: object[];
    relationships?: object;
} | undefined;
/**
 * Get the layout of an error page.
 *
 * Nova also shows its error page for a page that isn't registered, with the props of that page. Its own layout has no
 * section for the error.
 *
 * @param {object|null|undefined} page The page's document.
 * @returns {object[]}
 */
export function errorLayout(page: object | null | undefined): object[];
/**
 * A field of a resource in a JSON:API document: `value` is what to show, and `schema` has the value for logic and
 * forms, with what the field needs to show it.
 */
export type Attribute = {
    value: string | null;
    schema: {
        value: any;
        type: string;
        label: string;
        format: string;
        sortable: boolean;
        readonly: boolean;
        props: object;
    };
    lines?: Attribute[];
};
