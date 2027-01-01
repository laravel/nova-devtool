import type { Emitter } from '../../vue/types/emitter';
export declare function useDragAndDrop(emitter: Emitter): {
    startedDrag: import("vue").Ref<boolean, boolean>;
    handleOnDragEnter: () => boolean;
    handleOnDragLeave: () => boolean;
    handleOnDrop: (e: DragEvent) => void;
};
