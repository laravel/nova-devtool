import type { ButtonPadding, ButtonSize, ButtonState, ButtonVariant, IconName } from './types';
type ButtonProps = {
    as?: 'button' | 'div' | 'span';
    /**
     * Give the button's styles to the slot's only element, such as a link. The label, icons and loader don't render.
     */
    asChild?: boolean;
    size?: ButtonSize;
    label?: string | number;
    variant?: ButtonVariant;
    state?: ButtonState;
    padding?: ButtonPadding;
    loading?: boolean;
    disabled?: boolean;
    icon?: IconName;
    leadingIcon?: IconName;
    trailingIcon?: IconName;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<ButtonProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<ButtonProps> & Readonly<{}>, {
    state: ButtonState;
    size: ButtonSize;
    variant: ButtonVariant;
    asChild: boolean;
    as: "button" | "div" | "span";
    padding: ButtonPadding;
    loading: boolean;
    disabled: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
