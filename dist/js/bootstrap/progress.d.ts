/**
 * Nova's progress bar (`Nova.$progress`): the NProgress API that tools,
 * cards and fields use, driving Inertia's built-in progress bar, so page
 * visits and Nova's own requests share one bar.
 *
 * @returns {{ start: () => void, done: () => void, set: (n: number) => void, inc: (amount?: number) => void, isStarted: () => boolean, remove: () => void, readonly status: number|null }}
 */
export function createProgress(): {
    start: () => void;
    done: () => void;
    set: (n: number) => void;
    inc: (amount?: number) => void;
    isStarted: () => boolean;
    remove: () => void;
    readonly status: number | null;
};
