/**
 * Call a function on an interval, paused while the tab is in the background.
 *
 * This matches Inertia's `router.poll()` with `background: 'pause'`, for polls
 * that call an endpoint instead of reloading the page. When the tab is shown
 * again, an overdue call runs at once and the interval starts over.
 *
 * @param {number} interval In milliseconds.
 * @param {() => void} callback
 * @returns {{ stop: () => void }}
 */
export default function pollWhileVisible(interval: number, callback: () => void): {
    stop: () => void;
};
