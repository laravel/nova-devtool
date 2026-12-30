/**
 * Walk the menu's items, sections and groups, depth first.
 *
 * @param {Array<object>} menu
 * @returns {Generator<object>}
 */
export function menuItems(menu?: Array<object>): Generator<object>;
/**
 * Fill a menu's deferred badges in.
 *
 * A badge comes from `badges` when it's there. Otherwise the menu shown before
 * keeps its badge, so a refreshed menu doesn't flash a placeholder while its
 * deferred badges load again. A badge that was never loaded is `badgePending`.
 *
 * @param {Array<object>} menu
 * @param {Record<string, object|null>} [badges]
 * @param {Array<object>} [previousMenu]
 * @returns {Array<object>}
 */
export function withDeferredBadges(menu: Array<object>, badges?: Record<string, object | null>, previousMenu?: Array<object>): Array<object>;
/**
 * Determine if any of the menu's badges is deferred.
 *
 * @param {Array<object>} menu
 * @returns {boolean}
 */
export function hasDeferredBadges(menu: Array<object>): boolean;
/**
 * Determine if any of the menu's deferred badges hasn't been loaded yet.
 *
 * @param {Array<object>} menu
 * @returns {boolean}
 */
export function hasPendingBadges(menu: Array<object>): boolean;
/**
 * Get how often, in milliseconds, the menu's badges should be refreshed:
 * the shortest interval any badge asks for, or the app-wide one.
 *
 * @param {Array<object>} menu
 * @param {number|null} [defaultInterval] In milliseconds.
 * @returns {number|null}
 */
export function menuPollingInterval(menu: Array<object>, defaultInterval?: number | null): number | null;
/**
 * Reload the main menu, and its deferred badges, without touching the rest of
 * the page.
 *
 * Pass the router to use; it's Nova's by default. This module doesn't load
 * Inertia itself, so `novaConfig` can use it anywhere.
 *
 * @param {{ router?: object, menu?: boolean, badges?: boolean, onSuccess?: Function, onFinish?: Function }} [options]
 * @returns {void}
 */
export function reloadMainMenu({ router, menu, badges, onSuccess, onFinish, }?: {
    router?: object;
    menu?: boolean;
    badges?: boolean;
    onSuccess?: Function;
    onFinish?: Function;
}): void;
/**
 * The Inertia prop holding Nova's main menu.
 */
export const MENU_PROP: "novaMainMenu";
/**
 * The Inertia prop holding the main menu's deferred badges, keyed by item.
 * It's only resolved when asked for.
 */
export const BADGES_PROP: "novaMenuBadges";
