import type { NovaNotification } from '../../js/types/notification';
interface NotificationsState {
    notifications: NovaNotification[];
    notificationsShown: boolean;
    /** How many are unread, or `false` before they are fetched. */
    unreadNotifications: number | boolean;
}
export declare const useNotificationsStore: import("pinia").StoreDefinition<"nova.notifications", NotificationsState, {}, {
    toggleNotifications(): void;
    fetchNotifications(): Promise<void>;
    /**
     * Add a notification that was broadcast to the user.
     */
    receiveNotification(notification: NovaNotification): void;
    markNotificationAsUnread(id: string): Promise<import("../../js/nova").HttpResponse<any>>;
    markNotificationAsRead(id: string): Promise<import("../../js/nova").HttpResponse<any>>;
    deleteNotification(id: string): Promise<import("../../js/nova").HttpResponse<any>>;
    deleteAllNotifications(): Promise<import("../../js/nova").HttpResponse<any>>;
    markAllNotificationsAsRead(): Promise<import("../../js/nova").HttpResponse<any>>;
    /**
     * Apply a change at once, and roll it back when its request fails.
     */
    optimistically<T>(update: () => void, request: () => Promise<T>): Promise<T>;
    /**
     * Set the `read_at` of the given notifications and keep the unread count in step.
     */
    setReadAt(ids: string[], readAt: string | null): void;
}>;
export {};
