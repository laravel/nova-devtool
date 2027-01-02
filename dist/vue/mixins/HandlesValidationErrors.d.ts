declare namespace _default {
    let props: {
        field: {
            type: import("vue").PropType<any>;
            required: true;
        };
        errors: {
            default: () => Errors;
        };
    };
    namespace inject {
        namespace index {
            let _default: any;
            export { _default as default };
        }
        namespace viaParent {
            let _default_1: any;
            export { _default_1 as default };
        }
    }
    function data(): {
        errorClass: string;
    };
    namespace computed {
        /**
         * @returns {string[]}
         */
        function errorClasses(): string[];
        /**
         * @returns {string}
         */
        function fieldAttribute(): string;
        /**
         * @returns {string}
         */
        function validationKey(): string;
        /**
         * @returns {boolean}
         */
        function hasError(): boolean;
        /**
         * @returns {string}
         */
        function firstError(): string;
        /**
         * @returns {string|null}
         */
        function nestedAttribute(): string | null;
        /**
         * @returns {string|null}
         */
        function nestedValidationKey(): string | null;
    }
}
export default _default;
import { Errors } from '../../js/util/FormValidation';
