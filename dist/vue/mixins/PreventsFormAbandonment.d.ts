declare namespace _default {
    let mixins: {
        data(): {
            formInteracted: boolean;
        };
        mounted(): void;
        beforeUnmount(): void;
        methods: {
            trackFormInteraction(event: Event): void;
            handleFormFieldValueChanged(formUniqueId: string): void;
        };
    }[];
    function data(): {
        navigateBackUsingHistory: boolean;
        formAbandonmentId: string;
    };
    function beforeUnmount(): void;
    namespace methods {
        /**
         * Leave the page without asking about this form, such as once it was saved. Other forms on the page still ask.
         *
         * @api
         */
        function allowLeavingForm(): void;
        /**
         * Ask before leaving the page.
         *
         * @api
         */
        function preventLeavingForm(): void;
        /**
         * Prevent accidental abandonment only if form was changed.
         *
         * @api
         */
        function updateFormStatus(): void;
        /**
         * Handle a change to the form or its fields. Override it to do something else with the change.
         *
         * @api
         */
        function onUpdateFormStatus(): void;
        /**
         * @deprecated 6.0.0 Nova no longer goes back through the browser's history.
         */
        function enableNavigateBackUsingHistory(): void;
        /**
         * @deprecated 6.0.0 Nova no longer goes back through the browser's history.
         */
        function disableNavigateBackUsingHistory(): void;
        /**
         * Leave the form without asking, such as when the user cancels it.
         *
         * @param {boolean} [reset=false] Deprecated since 6.0.0: call `window.history.back()` afterwards instead.
         */
        function handleProceedingToPreviousPage(reset?: boolean): void;
        /**
         * @api
         * @param {string} url
         */
        function proceedToPreviousPage(url: string): void;
    }
    namespace computed {
        /**
         * Determine if the page can be left without asking, which covers every form on it.
         *
         * @api
         * @returns {boolean}
         */
        function canLeaveForm(): boolean;
    }
}
export default _default;
