import type { ComputedRef, Ref } from 'vue';
type TeleportTarget = Ref<HTMLElement | null | undefined>;
/**
 * Makes `element` (a ref to a DOM element) where menus and pickers inside this component teleport to.
 *
 * A modal dialog traps focus and blocks pointer events outside its content, so a menu teleported to the body
 * from inside it couldn't be focused or clicked. Teleporting into the dialog keeps it usable.
 */
export declare function provideTeleportTarget(element: TeleportTarget): void;
/**
 * Where a menu or picker should teleport to: the closest provided target, or the body.
 */
export declare function useTeleportTarget(): ComputedRef<HTMLElement | 'body'>;
export {};
