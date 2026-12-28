export function useDragAndDrop(emitter: any): {
    startedDrag: import("vue").Ref<boolean, boolean>;
    handleOnDragEnter: () => boolean;
    handleOnDragLeave: () => boolean;
    handleOnDrop: (e: any) => void;
};
