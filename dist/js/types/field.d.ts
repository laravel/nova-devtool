/**
 * A field of a resource in a JSON:API document: `value` is what to show, and `schema` has the value for logic and
 * forms, with what the field needs to show it.
 */
export interface Attribute {
    value: string | null;
    schema: {
        value: any;
        type: string;
        label: string;
        format: string;
        sortable: boolean;
        readonly: boolean;
        /** What the component of the field needs, such as `textAlign`. */
        props: Record<string, any>;
    };
    lines?: Attribute[];
}
