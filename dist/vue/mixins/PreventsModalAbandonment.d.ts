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
    namespace methods {
        /**
         * Close the topmost modal without asking, such as once its form was saved.
         *
         * @api
         */
        function allowLeavingModal(): void;
        /**
         * Ask before the topmost modal is closed with the escape key.
         *
         * @api
         */
        function preventLeavingModal(): void;
        /**
         * Prevent accidental abandonment only if form was changed.
         *
         * @api
         */
        function updateModalStatus(): void;
        /**
         * Handle a change to the form or its fields. Override it to do something else with the change.
         *
         * @api
         */
        function onUpdateFormStatus(): void;
        /**
         * Close the modal once the user agrees. Override it to do more than emit `close`.
         *
         * @api
         */
        function handleClose(): void;
        /**
         * Handle the modal's `close-via-escape` event.
         *
         * @api
         * @param {Event} event
         */
        function handlePreventModalAbandonmentOnClose(event: Event): void;
        /**
         * Call `proceed` right away without unsaved changes. Otherwise, ask in a modal, and call `proceed` or `revert` once
         * the user answers.
         *
         * @api
         * @param {Function} proceed
         * @param {Function} revert
         * @returns {Promise<void>}
         */
        function handlePreventModalAbandonment(proceed: Function, revert: Function): Promise<void>;
    }
    namespace computed {
        function canLeaveModal(): boolean;
    }
}
export default _default;
