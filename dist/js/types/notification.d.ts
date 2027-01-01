/** A notification as the interface needs it, which is also how it's broadcast. */
export interface NovaNotification {
    id: string;
    component: string | null;
    message: string | null;
    actionText: string | null;
    actionUrl: any;
    openInNewTab: boolean | null;
    icon: string | null;
    iconClass: string | null;
    created_at: string;
    created_at_friendly: string;
    read_at: string | null;
}
