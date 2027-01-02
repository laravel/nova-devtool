import type { FormField } from './useFormField';
export interface UploadCallbacks {
    onCompleted: (path: string, url: string) => unknown;
    onUploadProgress?: (event: any) => void;
    onFailure?: (error: any) => void;
}
/**
 * Upload the files that the user adds to a rich text field (`withFiles()`), as the `HandlesFieldAttachments` mixin does.
 * Call it in `setup()`, with what `useFormField()` returned.
 *
 * The uploads belong to a draft, whose ID the field has to send: call `fillAttachmentDraftId()` in its `fill()`. The
 * server deletes those that weren't saved, and those marked for removal, once the component is gone.
 */
export declare function useFieldAttachments({ fieldAttribute, fillIfVisible, }: Pick<FormField, 'fieldAttribute' | 'fillIfVisible'>): {
    uploadAttachment: (file: File, { onCompleted, onUploadProgress, onFailure }: UploadCallbacks) => Promise<void>;
    flagFileForRemoval: (url: string) => void;
    unflagFileForRemoval: (url: string) => void;
    fillAttachmentDraftId: (formData: FormData) => void;
};
