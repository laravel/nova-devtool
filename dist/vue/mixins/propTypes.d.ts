/**
 * @template {keyof typeof propTypes} T
 * @param {T[]} attributes
 * @returns {Pick<typeof propTypes, T>}
 */
export function mapProps<T extends keyof typeof propTypes>(attributes: T[]): Pick<typeof propTypes, T>;
declare namespace propTypes {
    namespace nested {
        export let type: BooleanConstructor;
        let _default: boolean;
        export { _default as default };
        export let required: boolean;
    }
    namespace preventInitialLoading {
        let type_1: BooleanConstructor;
        export { type_1 as type };
        let _default_1: boolean;
        export { _default_1 as default };
        let required_1: boolean;
        export { required_1 as required };
    }
    namespace showHelpText {
        let type_2: BooleanConstructor;
        export { type_2 as type };
        let _default_2: boolean;
        export { _default_2 as default };
        let required_2: boolean;
        export { required_2 as required };
    }
    namespace shownViaNewRelationModal {
        let type_3: BooleanConstructor;
        export { type_3 as type };
        let _default_3: boolean;
        export { _default_3 as default };
        let required_3: boolean;
        export { required_3 as required };
    }
    namespace resourceId {
        let type_4: (NumberConstructor | StringConstructor)[];
        export { type_4 as type };
        let _default_4: any;
        export { _default_4 as default };
        let required_4: boolean;
        export { required_4 as required };
    }
    namespace resourceName {
        let type_5: StringConstructor;
        export { type_5 as type };
        let _default_5: any;
        export { _default_5 as default };
        let required_5: boolean;
        export { required_5 as required };
    }
    namespace relatedResourceId {
        let type_6: (NumberConstructor | StringConstructor)[];
        export { type_6 as type };
        let _default_6: any;
        export { _default_6 as default };
        let required_6: boolean;
        export { required_6 as required };
    }
    namespace relatedResourceName {
        let type_7: StringConstructor;
        export { type_7 as type };
        let _default_7: any;
        export { _default_7 as default };
        let required_7: boolean;
        export { required_7 as required };
    }
    let field: {
        type: import("vue").PropType<any>;
        required: true;
    };
    namespace viaResource {
        let type_8: StringConstructor;
        export { type_8 as type };
        let _default_8: any;
        export { _default_8 as default };
        let required_8: boolean;
        export { required_8 as required };
    }
    namespace viaResourceId {
        let type_9: (NumberConstructor | StringConstructor)[];
        export { type_9 as type };
        let _default_9: any;
        export { _default_9 as default };
        let required_9: boolean;
        export { required_9 as required };
    }
    namespace viaRelationship {
        let type_10: StringConstructor;
        export { type_10 as type };
        let _default_10: any;
        export { _default_10 as default };
        let required_10: boolean;
        export { required_10 as required };
    }
    namespace relationshipType {
        let type_11: StringConstructor;
        export { type_11 as type };
        let _default_11: string;
        export { _default_11 as default };
        let required_11: boolean;
        export { required_11 as required };
    }
    namespace shouldOverrideMeta {
        let type_12: BooleanConstructor;
        export { type_12 as type };
        let _default_12: boolean;
        export { _default_12 as default };
        let required_12: boolean;
        export { required_12 as required };
    }
    namespace disablePagination {
        let type_13: BooleanConstructor;
        export { type_13 as type };
        let _default_13: boolean;
        export { _default_13 as default };
        let required_13: boolean;
        export { required_13 as required };
    }
    namespace clickAction {
        let type_14: StringConstructor;
        export { type_14 as type };
        let _default_14: string;
        export { _default_14 as default };
        let required_14: boolean;
        export { required_14 as required };
        export function validator(val: any): boolean;
    }
    namespace mode {
        let type_15: StringConstructor;
        export { type_15 as type };
        let _default_15: string;
        export { _default_15 as default };
        let required_15: boolean;
        export { required_15 as required };
        export function validator_1(v: any): boolean;
        export { validator_1 as validator };
    }
}
export {};
