export interface MenuBadge {
    value: string;
    typeClass: string;
}
/** A section, group or item of Nova's menus, as the server gives it. */
export interface MenuItem {
    key?: string;
    /** Such as `menu-item`, or a component of the application. */
    component: string;
    name: string;
    path: string | null;
    external?: boolean;
    target?: string | null;
    method?: string;
    data?: Record<string, any> | null;
    headers?: Record<string, string> | null;
    active?: boolean;
    icon?: string;
    badge?: MenuBadge | null;
    /** The key of a badge that loads after the page. */
    deferredBadge?: string | null;
    /** Whether the deferred badge was never loaded. */
    badgePending?: boolean;
    /** In seconds. */
    badgePollingInterval?: number | null;
    collapsable?: boolean;
    collapsedByDefault?: boolean;
    items?: MenuItem[];
    prefetch?: boolean;
}
