export const useNotificationsStore: import("pinia").StoreDefinition<"nova.notifications", {
    notifications: any[];
    notificationsShown: boolean;
    unreadNotifications: boolean;
}, {}, {
    toggleNotifications(): void;
    fetchNotifications(): Promise<void>;
    /**
     * Add a notification that was broadcast to the user.
     *
     * @param {object} notification
     */
    receiveNotification(notification: object): void;
    markNotificationAsUnread(id: any): Promise<any>;
    markNotificationAsRead(id: any): Promise<any>;
    deleteNotification(id: any): Promise<any>;
    deleteAllNotifications(): Promise<any>;
    markAllNotificationsAsRead(): Promise<any>;
    /**
     * Apply a change at once, and roll it back when its request fails.
     *
     * @param {() => void} update
     * @param {() => Promise<any>} request
     */
    optimistically(update: () => void, request: () => Promise<any>): Promise<any>;
    /**
     * Set the `read_at` of the given notifications and keep the unread count in step.
     *
     * @param {Array<string>} ids
     * @param {string|null} readAt
     */
    setReadAt(ids: Array<string>, readAt: string | null): void;
}>;
