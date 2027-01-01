declare namespace _default {
    function provide(): {
        novaRelatedForms: () => any;
    };
    namespace props {
        namespace formProp {
            export let type: StringConstructor;
            let _default: any;
            export { _default as default };
        }
    }
    function data(): {
        /** The forms of the `HasOne` relationships in the form, by the attribute of their field. */
        relatedForms: {};
    };
    function created(): void;
    namespace methods {
        /**
         * Take the form from the page, for the next time that it loads.
         */
        function takeFormFromInertia(): void;
        /**
         * Get the form from the Inertia page: the one that the page was opened with, and from then on its reloaded prop, such
         * as when the user keeps editing after saving, or goes back to the page.
         *
         * @returns {Promise<object|null>} `null` when the page doesn't have it, or failed to load it. The endpoint of the
         *   form's fields then responds with the form, or with the error to show.
         */
        function getFormFromInertia(): Promise<object | null>;
    }
}
export default _default;
