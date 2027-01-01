import type { Attribute } from '../../js/types/field';
import type { LayoutPanel, LayoutSection } from '../../js/types/layout';
export { arrange, arrangeCards, arrangePivotFields, layoutSection, } from '../../js/util/layout';
export type { Attribute };
/** What the component of a package gets as its `field` prop, with the names that fields had before Nova 6. */
export type LegacyField = Record<string, any>;
/** A panel with its fields: attributes, or the `field` props of packages. */
export interface RecordPanel {
    fields: any[];
    [key: string]: any;
}
/** A record as the pages use it. */
export interface ResourceRecord {
    type: string;
    id: LegacyField;
    /** In the order of the page's layout. */
    attributes: Attribute[];
    /** The same fields for packages. */
    readonly fields: LegacyField[];
    [key: string]: any;
}
/** An index, relationship index or lens as the pages use it, with the `meta` of its document. */
export interface ResourceIndex {
    resources: ResourceRecord[];
    prevPageUrl: string | null;
    nextPageUrl: string | null;
    [key: string]: any;
}
/** The document of a page. */
interface PageDocument {
    data?: {
        attributes?: {
            kind?: string;
            layout?: LayoutSection[];
        };
    };
}
/** A resource object of a document. */
interface ResourceObject {
    type: string;
    attributes?: Record<string, Attribute>;
    relationships?: Relationships;
    meta: Record<string, any>;
}
type Relationships = Record<string, Attribute | {
    data?: any;
    meta?: Record<string, any>;
}>;
interface IndexDocument {
    data: ResourceObject[];
    meta?: Record<string, any>;
    links?: {
        prev?: string | null;
        next?: string | null;
    };
}
export interface RelatedLayout {
    relationship?: string;
    panels?: LayoutPanel[];
    relationships?: Record<string, RelatedLayout>;
}
/**
 * Determine if the given field is an attribute, and not the `field` prop that components of packages receive.
 */
export declare function isAttribute(field: any): field is Attribute;
/**
 * Get what the component of the given field needs, such as `textAlign`: both kinds of fields have it, and so does an
 * element that isn't a field.
 */
export declare function fieldProps(field: any): Record<string, any>;
/**
 * Get the name of the component that shows the given field, such as `detail-text-field`.
 */
export declare function fieldComponent(type: string, field: any): string;
/**
 * Get the attribute of the given `field` prop, such as when a package shows one of Nova's own field components.
 */
export declare function toAttribute(field: any): Attribute;
/**
 * Get the `field` prop for the component of a package, with the names that fields had before Nova 6.
 */
export declare function toLegacyField(attribute: any): LegacyField;
/**
 * Read the document of an index, a relationship index or a lens.
 *
 * @param columns The names of the columns in the page's layout, in their order.
 */
export declare function readIndex(document: IndexDocument | null | undefined, columns?: string[]): ResourceIndex | null;
/**
 * Read the document of a record: its detail view, preview or peek.
 *
 * On a page, the panels are in the page's layout. A response of `/nova-api` has its own ones.
 *
 * @param layoutPanels The panels in the page's layout.
 */
export declare function readRecord(document: {
    data: ResourceObject;
}, layoutPanels?: LayoutPanel[]): {
    title: string;
    panels: RecordPanel[];
    resource: ResourceRecord;
};
/**
 * Get a panel with its fields for the component of a package.
 */
export declare function toLegacyPanel(panel: RecordPanel): RecordPanel;
/**
 * Get the layout of the record in one of the relationships of the given section, such as a `HasOne`: its panels, and the
 * relationships in them.
 *
 * @param section The `panels` section of the page, or the layout of another related record.
 */
export declare function relatedRecordLayout(section: Pick<RelatedLayout, 'relationships'> | null | undefined, viaRelationship: string): RelatedLayout | undefined;
/**
 * Get the layout of an error page.
 *
 * Nova also shows its error page for a page that isn't registered, with the props of that page. Its own layout has no
 * section for the error.
 *
 * @param page The page's document.
 */
export declare function errorLayout(page: PageDocument | null | undefined): LayoutSection[];
