import { type Ref } from 'vue';
/** A file that is stored already, or one that the user chose. */
interface PreviewableFile {
    type: string;
    previewUrl?: string | null;
    originalFile?: Blob | null;
    [key: string]: any;
}
export declare function useFilePreviews(file: Ref<PreviewableFile>): {
    imageTypes: string[];
    isImage: import("vue").ComputedRef<boolean>;
    type: import("vue").ComputedRef<"image" | "other">;
    previewUrl: import("vue").ComputedRef<string>;
};
export {};
