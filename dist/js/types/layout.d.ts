/** A panel in the layout of a page, which has the attributes of its fields. */
export interface LayoutPanel {
    attribute?: string | null;
    fields: string[];
    [key: string]: any;
}
/** A section of a page's layout, such as its `cards`. */
export interface LayoutSection<Panel = LayoutPanel> {
    type: string;
    /** The page prop with the data of the section. */
    prop?: string;
    fields?: string[];
    filters?: string[];
    lenses?: string[];
    cards?: string[];
    panels?: Panel[];
    /** The records and forms of relationships, by the name of their field. */
    relationships?: Record<string, {
        prop?: string;
        fields?: string[];
    }>;
}
