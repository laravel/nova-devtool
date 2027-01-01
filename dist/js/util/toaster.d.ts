declare const TYPES: readonly ["success", "error", "info", "warning"];
type ToastType = (typeof TYPES)[number];
interface ToastHandle {
    goAway: (delay?: number) => void;
}
interface ToastAction {
    text?: string | null;
    onClick?: (event: MouseEvent, toast: ToastHandle) => void;
}
/** The options of toastedjs. */
export interface ToastOptions {
    type?: string;
    /** In milliseconds. `null` keeps the toast until it's dismissed. */
    duration?: number | null;
    action?: ToastAction | ToastAction[];
}
interface SonnerAction {
    label: string;
    onClick: (event: any) => void;
}
interface SonnerOptions {
    duration?: number;
    action?: SonnerAction;
    cancel?: SonnerAction;
}
type ToastId = string | number;
type ShowToast = (message: string, options?: SonnerOptions) => ToastId;
/** Sonner's `toast()`, from `vue-sonner` or `sonner`. */
export type SonnerToast = ShowToast & Record<ToastType, ShowToast> & {
    dismiss: (id?: ToastId) => unknown;
};
export interface Toaster {
    /** The toasts that `register()` added, by their name. */
    global: Record<string, (payload?: any) => ToastHandle>;
    show(message: unknown, options?: ToastOptions): ToastHandle;
    success(message: unknown, options?: ToastOptions): ToastHandle;
    error(message: unknown, options?: ToastOptions): ToastHandle;
    info(message: unknown, options?: ToastOptions): ToastHandle;
    warning(message: unknown, options?: ToastOptions): ToastHandle;
    register(name: string, message: string | ((payload: any) => string), options?: ToastOptions): void;
    clear(): void;
}
/**
 * Translate toastedjs options to Sonner's.
 *
 * Supports `type`, `duration` (`null` keeps the toast until it's dismissed), and `action`, an object or array of
 * objects with `text` and `onClick(event, toast)`. The first action becomes Sonner's action button, the second its
 * cancel button.
 */
export declare function sonnerOptions(options: ToastOptions | undefined, handle: () => ToastHandle): SonnerOptions;
/**
 * Create `Nova.$toasted`, which keeps toastedjs's API on top of Sonner, so packages calling
 * `Nova.$toasted.show(message, { type, duration, action })` keep working. Use `Nova.success()`, `Nova.error()`,
 * `Nova.info()` and `Nova.warning()` in new code.
 *
 * Messages are shown as text: toastedjs rendered them as HTML.
 *
 * @param toast Sonner's `toast()`, from `vue-sonner` or `sonner`.
 */
export declare function createToaster(toast: SonnerToast): Toaster;
export {};
