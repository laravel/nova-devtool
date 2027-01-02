declare namespace _default {
    let props: Pick<{
        nested: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        preventInitialLoading: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        showHelpText: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        shownViaNewRelationModal: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        resourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        resourceName: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        relatedResourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        relatedResourceName: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        field: {
            type: import("vue").PropType<any>;
            required: true;
        };
        viaResource: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        viaResourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        viaRelationship: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        relationshipType: {
            type: StringConstructor;
            default: string;
            required: boolean;
        };
        shouldOverrideMeta: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        disablePagination: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
        clickAction: {
            type: StringConstructor;
            default: string;
            required: boolean;
            validator: (val: any) => boolean;
        };
        mode: {
            type: StringConstructor;
            default: string;
            required: boolean;
            validator: (v: any) => boolean;
        };
    }, "resourceId" | "resourceName" | "relatedResourceId" | "relatedResourceName" | "field" | "viaResource" | "viaResourceId" | "viaRelationship" | "mode">;
    namespace methods {
        function fetchPreviewContent(value: any): Promise<any>;
    }
}
export default _default;
