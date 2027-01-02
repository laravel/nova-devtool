declare namespace _default {
    let emits: string[];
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
    }, "resourceName" | "field">;
    function created(): Promise<void>;
    function data(): {
        draftId: any;
        files: any[];
        filesToRemove: any[];
    };
    namespace methods {
        /**
         * Upload an attachment.
         *
         * @param {any} file
         * @param {{onUploadProgress?: Function, onCompleted?: Function, onFailure?: Function}}
         */
        function uploadAttachment(file: any, { onUploadProgress, onCompleted, onFailure }: {
            onUploadProgress?: Function;
            onCompleted?: Function;
            onFailure?: Function;
        }): void;
        /**
         * Remove an attachment from the server.
         *
         * @param {string} url
         */
        function flagFileForRemoval(url: string): void;
        /**
         * Unflag an attachment from removal.
         *
         * @param {string} url
         */
        function unflagFileForRemoval(url: string): void;
        /**
         * Purge pending attachments for the draft
         */
        function clearAttachments(): void;
        function clearFilesMarkedForRemoval(): void;
        /**
         * Fill draft id for the field.
         *
         * @param {FormData} formData
         */
        function fillAttachmentDraftId(formData: FormData): void;
    }
}
export default _default;
