export function useFilePreviews(file: any): {
    imageTypes: string[];
    isImage: import("vue").ComputedRef<boolean>;
    type: import("vue").ComputedRef<"image" | "other">;
    previewUrl: import("vue").ComputedRef<any>;
};
