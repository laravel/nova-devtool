import type { HTMLAttributes, ReactNode } from 'react';
import { type BadgeType, type BadgeVariant } from '../shared/badge';
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
    icon?: string;
    variant?: BadgeVariant;
    type?: BadgeType;
    /** Shows a button to remove it, which calls `onRemove`. */
    removable?: boolean;
    onRemove?: () => void;
    children?: ReactNode;
};
export declare function Badge({ icon, variant, type, removable, onRemove, className, children, ...props }: BadgeProps): import("react").JSX.Element;
