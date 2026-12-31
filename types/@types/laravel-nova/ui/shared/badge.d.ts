export type BadgeVariant = 'info' | 'warning' | 'success' | 'danger';
export type BadgeType = 'pill' | 'brick';
export declare const badgeVariants: (props?: {
    variant?: "default" | "destructive" | "secondary" | "outline";
} & import("class-variance-authority/types").ClassProp) => string;
/**
 * Get the classes that Nova adds to shadcn's secondary badge.
 */
export declare const badgeClasses: (variant: BadgeVariant, type: BadgeType) => string[];
