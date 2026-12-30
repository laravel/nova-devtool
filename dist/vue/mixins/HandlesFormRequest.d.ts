declare namespace _default {
    namespace props {
        namespace formUniqueId {
            let type: StringConstructor;
        }
    }
    function data(): {
        validationErrors: Errors;
    };
    namespace methods {
        /**
         * Handle all response error.
         *
         * @param {HttpResponse} error
         */
        function handleResponseError(error: HttpResponse): void;
        /**
         * Handle creating response error.
         *
         * @param {HttpResponse} error
         */
        function handleOnCreateResponseError(error: HttpResponse): void;
        /**
         * Handle updating response error.
         *
         * @param {HttpResponse} error
         */
        function handleOnUpdateResponseError(error: HttpResponse): void;
        /**
         * Reset validation errors.
         */
        function resetErrors(): void;
    }
}
export default _default;
export type HttpResponse = import("../../js/bootstrap/http").HttpResponse;
import { Errors } from '../../js/util/FormValidation';
