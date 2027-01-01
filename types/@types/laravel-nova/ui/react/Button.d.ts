import { type ButtonHTMLAttributes, type ReactNode, type Ref } from 'react';
import type { ButtonPadding, ButtonSize, ButtonState, ButtonVariant, IconName } from '../types';
interface ButtonStyle {
    variant?: ButtonVariant;
    size?: ButtonSize;
    state?: ButtonState;
    padding?: ButtonPadding;
    loading?: boolean;
    className?: string;
}
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle & {
    as?: 'button' | 'div' | 'span';
    /** Give the button's styles to its only child, such as a link. The label, icons and loader don't render. */
    asChild?: boolean;
    label?: string | number;
    icon?: IconName;
    leadingIcon?: IconName;
    trailingIcon?: IconName;
    /** Shown in place of the label. */
    children?: ReactNode;
    ref?: Ref<HTMLButtonElement>;
};
/** Get the classes of a button, for an element that has to look like one. */
export declare const buttonClass: (style?: ButtonStyle) => string;
export declare function Button({ as, asChild, variant, size, state, padding, loading, disabled, label, icon, leadingIcon, trailingIcon, className, children, type, ref, ...props }: ButtonProps): import("react").JSX.Element | null;
export {};
