type BadgeVariants = 'info' | 'warning' | 'success' | 'danger';
type BadgeStyles = 'pill' | 'brick';
type BadgeProps = {
    icon?: string;
    rounded?: boolean;
    variant?: BadgeVariants;
    type?: BadgeStyles;
    extraClasses?: string | string[];
    removable?: boolean;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<BadgeProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<BadgeProps> & Readonly<{}>, {
    type: BadgeStyles;
    variant: BadgeVariants;
    removable: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
