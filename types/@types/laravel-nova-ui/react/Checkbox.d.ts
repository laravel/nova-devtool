import type { HTMLAttributes, ReactNode, Ref } from 'react';
export type CheckboxProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    label?: string;
    onChange?: (checked: boolean) => void;
    /** Shown in place of the label. */
    children?: ReactNode;
    ref?: Ref<HTMLDivElement>;
};
/** A checkbox whose value its parent keeps. It isn't a native one, so a form doesn't submit it. */
export declare function Checkbox({ checked, indeterminate, disabled, label, onChange, onClick, onKeyDown, className, children, ref, ...props }: CheckboxProps): import("react").JSX.Element;
