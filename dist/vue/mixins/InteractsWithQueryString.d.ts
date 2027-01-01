declare namespace _default {
    function created(): Promise<void>;
    let methods: {
        pushAfterUpdatingQueryString(value: any): Promise<any>;
        syncQueryString: () => Promise<void>;
        updateQueryString: (value: Record<string, any>) => Promise<{
            searchParams: URLSearchParams;
            nextUrl: string | null;
            page: import("@inertiajs/core").Page;
        }>;
    };
    let computed: import("pinia")._MapStateReturn<import("../../vue/store/nova").NovaState, {
        isPasswordConfirmed: (state: {
            baseUri: string;
            currentUser: {
                [x: string]: unknown;
                id: number | string;
                name?: string | null;
                email?: string | null;
                avatar?: string | null;
                impersonating?: boolean;
            };
            currentUserPasswordConfirmed: boolean | null;
            mainMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            userMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            breadcrumbs: {
                name: string;
                path: string | null;
            }[];
            resources: {
                [x: string]: unknown;
                uriKey: string;
                label: string;
                singularLabel: string;
                createButtonLabel: string;
                updateButtonLabel: string;
                searchable: boolean;
                authorizedToCreate: boolean;
                debounce: number;
                savedLenses: boolean;
                prefetch?: boolean;
                promptableFilters?: boolean;
            }[];
            version: string;
            mainMenuShown: boolean;
            unsavedForms: string[];
            openModals: string[];
            unsavedModals: string[];
            leavePrompt: {
                modalId: string | null;
                resolve: (leave: boolean) => void;
            };
            validLicense: boolean;
            queryStringParams: Record<string, string>;
            compiledQueryStringParams: string;
            lastRetrievedAt: number | null;
            serverClockOffset: number;
        } & import("pinia").PiniaCustomStateProperties<import("../../vue/store/nova").NovaState>) => boolean;
        currentVersion: (state: {
            baseUri: string;
            currentUser: {
                [x: string]: unknown;
                id: number | string;
                name?: string | null;
                email?: string | null;
                avatar?: string | null;
                impersonating?: boolean;
            };
            currentUserPasswordConfirmed: boolean | null;
            mainMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            userMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            breadcrumbs: {
                name: string;
                path: string | null;
            }[];
            resources: {
                [x: string]: unknown;
                uriKey: string;
                label: string;
                singularLabel: string;
                createButtonLabel: string;
                updateButtonLabel: string;
                searchable: boolean;
                authorizedToCreate: boolean;
                debounce: number;
                savedLenses: boolean;
                prefetch?: boolean;
                promptableFilters?: boolean;
            }[];
            version: string;
            mainMenuShown: boolean;
            unsavedForms: string[];
            openModals: string[];
            unsavedModals: string[];
            leavePrompt: {
                modalId: string | null;
                resolve: (leave: boolean) => void;
            };
            validLicense: boolean;
            queryStringParams: Record<string, string>;
            compiledQueryStringParams: string;
            lastRetrievedAt: number | null;
            serverClockOffset: number;
        } & import("pinia").PiniaCustomStateProperties<import("../../vue/store/nova").NovaState>) => string;
        canLeaveForm: (state: {
            baseUri: string;
            currentUser: {
                [x: string]: unknown;
                id: number | string;
                name?: string | null;
                email?: string | null;
                avatar?: string | null;
                impersonating?: boolean;
            };
            currentUserPasswordConfirmed: boolean | null;
            mainMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            userMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            breadcrumbs: {
                name: string;
                path: string | null;
            }[];
            resources: {
                [x: string]: unknown;
                uriKey: string;
                label: string;
                singularLabel: string;
                createButtonLabel: string;
                updateButtonLabel: string;
                searchable: boolean;
                authorizedToCreate: boolean;
                debounce: number;
                savedLenses: boolean;
                prefetch?: boolean;
                promptableFilters?: boolean;
            }[];
            version: string;
            mainMenuShown: boolean;
            unsavedForms: string[];
            openModals: string[];
            unsavedModals: string[];
            leavePrompt: {
                modalId: string | null;
                resolve: (leave: boolean) => void;
            };
            validLicense: boolean;
            queryStringParams: Record<string, string>;
            compiledQueryStringParams: string;
            lastRetrievedAt: number | null;
            serverClockOffset: number;
        } & import("pinia").PiniaCustomStateProperties<import("../../vue/store/nova").NovaState>) => boolean;
        topmostModal: (state: {
            baseUri: string;
            currentUser: {
                [x: string]: unknown;
                id: number | string;
                name?: string | null;
                email?: string | null;
                avatar?: string | null;
                impersonating?: boolean;
            };
            currentUserPasswordConfirmed: boolean | null;
            mainMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            userMenu: {
                key?: string;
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
                badge?: {
                    value: string;
                    typeClass: string;
                };
                deferredBadge?: string | null;
                badgePending?: boolean;
                badgePollingInterval?: number | null;
                collapsable?: boolean;
                collapsedByDefault?: boolean;
                items?: /*elided*/ any[];
                prefetch?: boolean;
            }[];
            breadcrumbs: {
                name: string;
                path: string | null;
            }[];
            resources: {
                [x: string]: unknown;
                uriKey: string;
                label: string;
                singularLabel: string;
                createButtonLabel: string;
                updateButtonLabel: string;
                searchable: boolean;
                authorizedToCreate: boolean;
                debounce: number;
                savedLenses: boolean;
                prefetch?: boolean;
                promptableFilters?: boolean;
            }[];
            version: string;
            mainMenuShown: boolean;
            unsavedForms: string[];
            openModals: string[];
            unsavedModals: string[];
            leavePrompt: {
                modalId: string | null;
                resolve: (leave: boolean) => void;
            };
            validLicense: boolean;
            queryStringParams: Record<string, string>;
            compiledQueryStringParams: string;
            lastRetrievedAt: number | null;
            serverClockOffset: number;
        } & import("pinia").PiniaCustomStateProperties<import("../../vue/store/nova").NovaState>) => string;
        canLeaveModal(): boolean;
    }, "queryStringParams">;
}
export default _default;
