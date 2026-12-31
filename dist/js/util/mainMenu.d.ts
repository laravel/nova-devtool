import type { Router } from '@inertiajs/core';
import type { MenuBadge, MenuItem } from '../../js/types/menu';
/**
 * The Inertia prop holding Nova's main menu.
 */
export declare const MENU_PROP = "novaMainMenu";
/**
 * The Inertia prop holding the main menu's deferred badges, keyed by item.
 * It's only resolved when asked for.
 */
export declare const BADGES_PROP = "novaMenuBadges";
type Badges = Record<string, MenuBadge | null>;
interface ReloadMenuOptions {
    router?: Pick<Router, 'reload'>;
    menu?: boolean;
    badges?: boolean;
    onSuccess?: () => void;
    onFinish?: () => void;
}
/**
 * Walk the menu's items, sections and groups, depth first.
 */
export declare function menuItems(menu?: MenuItem[] | null): Generator<MenuItem>;
/**
 * Fill a menu's deferred badges in.
 *
 * A badge comes from `badges` when it's there. Otherwise the menu shown before
 * keeps its badge, so a refreshed menu doesn't flash a placeholder while its
 * deferred badges load again. A badge that was never loaded is `badgePending`.
 */
export declare function withDeferredBadges(menu: MenuItem[] | null, badges?: Badges, previousMenu?: MenuItem[] | null): MenuItem[];
/**
 * Determine if any of the menu's badges is deferred.
 */
export declare function hasDeferredBadges(menu: MenuItem[] | null): boolean;
/**
 * Determine if any of the menu's deferred badges hasn't been loaded yet.
 */
export declare function hasPendingBadges(menu: MenuItem[] | null): boolean;
/**
 * Get how often, in milliseconds, the menu's badges should be refreshed:
 * the shortest interval any badge asks for, or the app-wide one.
 *
 * @param defaultInterval In milliseconds.
 */
export declare function menuPollingInterval(menu: MenuItem[] | null, defaultInterval?: number | null): number | null;
/**
 * Reload the main menu, and its deferred badges, without touching the rest of
 * the page.
 *
 * Pass the router to use; it's Nova's by default. This module doesn't load
 * Inertia itself, so `novaConfig` can use it anywhere.
 */
export declare function reloadMainMenu({ router, menu, badges, onSuccess, onFinish, }?: ReloadMenuOptions): void;
export {};
