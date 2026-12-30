declare namespace _default {
    function data(): {
        formInteracted: boolean;
    };
    function mounted(): void;
    function beforeUnmount(): void;
    namespace methods {
        /**
         * @param {Event} event
         */
        function trackFormInteraction(event: Event): void;
        /**
         * Fields also announce their value as they load, which isn't a change the user made.
         *
         * @param {string} formUniqueId
         */
        function handleFormFieldValueChanged(formUniqueId: string): void;
    }
}
export default _default;
