/**
 * Translate toastedjs options to Sonner's.
 *
 * Supports `type`, `duration` (`null` keeps the toast until it's dismissed), and `action`, an object or array of
 * objects with `text` and `onClick(event, toast)`. The first action becomes Sonner's action button, the second its
 * cancel button.
 *
 * @param {object} options
 * @param {() => { goAway: Function }} handle
 * @returns {object}
 */
export function sonnerOptions(options: object, handle: () => {
    goAway: Function;
}): object;
/**
 * Create `Nova.$toasted`, which keeps toastedjs's API on top of Sonner, so packages calling
 * `Nova.$toasted.show(message, { type, duration, action })` keep working. Use `Nova.success()`, `Nova.error()`,
 * `Nova.info()` and `Nova.warning()` in new code.
 *
 * Messages are shown as text: toastedjs rendered them as HTML.
 *
 * @param {Function} toast Sonner's `toast()`, from `vue-sonner` or `sonner`.
 */
export function createToaster(toast: Function): {
    global: {};
    /**
     * Show a toast and return an object whose `goAway(delay)` dismisses it.
     *
     * @param {string} message
     * @param {object} options
     */
    show(message: string, options?: object): {
        goAway: (delay?: number) => number;
    };
    success(message: any, options?: {}): {
        goAway: (delay?: number) => number;
    };
    error(message: any, options?: {}): {
        goAway: (delay?: number) => number;
    };
    info(message: any, options?: {}): {
        goAway: (delay?: number) => number;
    };
    warning(message: any, options?: {}): {
        goAway: (delay?: number) => number;
    };
    /**
     * Register a toast under a name, shown later with `Nova.$toasted.global[name](payload)`.
     */
    register(name: any, message: any, options?: {}): void;
    /**
     * Dismiss every toast.
     */
    clear(): void;
};
