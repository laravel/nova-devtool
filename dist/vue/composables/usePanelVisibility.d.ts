import type { Emitter } from '../../vue/types/emitter';
interface FieldsPanel {
    fields: {
        attribute: string;
        visible: boolean;
    }[];
    [key: string]: any;
}
export declare function usePanelVisibility(panel?: FieldsPanel, emitter?: Emitter | null): {
    handleFieldShown: (field: string) => void;
    handleFieldHidden: (field: string) => void;
    visibleFieldsCount: import("vue").Ref<number, number>;
};
export {};
