declare namespace _default {
    let emits: string[];
    let props: {
        resource: {};
        panel: {};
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
    };
    namespace methods {
        /**
         * Handle the actionExecuted event and pass it up the chain.
         */
        function actionExecuted(): void;
    }
}
export default _default;
