import type { Page } from '@inertiajs/core';
import type { Breadcrumb } from '../../js/types/breadcrumb';
import type { MenuItem } from '../../js/types/menu';
import type { ResourceInformation } from '../../js/types/resource';
import type { User } from '../../js/types/user';
export interface NovaState {
    baseUri: string;
    currentUser: User | null;
    currentUserPasswordConfirmed: boolean | null;
    mainMenu: MenuItem[];
    userMenu: MenuItem[];
    breadcrumbs: Breadcrumb[];
    resources: ResourceInformation[];
    version: string;
    mainMenuShown: boolean;
    /** The IDs of the forms with unsaved changes. */
    unsavedForms: string[];
    /** The IDs of the open modals, with the topmost last. */
    openModals: string[];
    /** The IDs of the open modals with unsaved changes. */
    unsavedModals: string[];
    /** The question about unsaved changes that is waiting for an answer, and the ID of the modal it's about, if any. */
    leavePrompt: {
        modalId: string | null;
        resolve: (leave: boolean) => void;
    } | null;
    validLicense: boolean;
    queryStringParams: Record<string, string>;
    compiledQueryStringParams: string;
    /** Traffic Cop's `_retrieved_at`, on the server's clock. */
    lastRetrievedAt: number | null;
    /** How far the browser's clock is from the server's, in milliseconds. */
    serverClockOffset: number;
}
export declare const useNovaStore: import("pinia").StoreDefinition<"nova", NovaState, {
    /**
     * Determine if the current user recently confirmed their password.
     */
    isPasswordConfirmed: (state: {
        baseUri: string;
        currentUser: {
            [x: string]: unknown;
            id: number | string;
            name?: string | null | undefined;
            email?: string | null | undefined;
            avatar?: string | null | undefined;
            impersonating?: boolean | undefined;
        } | null;
        currentUserPasswordConfirmed: boolean | null;
        mainMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
        }[];
        userMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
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
            prefetch?: boolean | undefined;
            promptableFilters?: boolean | undefined;
        }[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: string[];
        openModals: string[];
        unsavedModals: string[];
        leavePrompt: {
            modalId: string | null;
            resolve: (leave: boolean) => void;
        } | null;
        validLicense: boolean;
        queryStringParams: Record<string, string>;
        compiledQueryStringParams: string;
        lastRetrievedAt: number | null;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<NovaState>) => boolean;
    currentVersion: (state: {
        baseUri: string;
        currentUser: {
            [x: string]: unknown;
            id: number | string;
            name?: string | null | undefined;
            email?: string | null | undefined;
            avatar?: string | null | undefined;
            impersonating?: boolean | undefined;
        } | null;
        currentUserPasswordConfirmed: boolean | null;
        mainMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
        }[];
        userMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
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
            prefetch?: boolean | undefined;
            promptableFilters?: boolean | undefined;
        }[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: string[];
        openModals: string[];
        unsavedModals: string[];
        leavePrompt: {
            modalId: string | null;
            resolve: (leave: boolean) => void;
        } | null;
        validLicense: boolean;
        queryStringParams: Record<string, string>;
        compiledQueryStringParams: string;
        lastRetrievedAt: number | null;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<NovaState>) => string;
    /**
     * Determine if the page can be left without asking about a form's unsaved changes.
     */
    canLeaveForm: (state: {
        baseUri: string;
        currentUser: {
            [x: string]: unknown;
            id: number | string;
            name?: string | null | undefined;
            email?: string | null | undefined;
            avatar?: string | null | undefined;
            impersonating?: boolean | undefined;
        } | null;
        currentUserPasswordConfirmed: boolean | null;
        mainMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
        }[];
        userMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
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
            prefetch?: boolean | undefined;
            promptableFilters?: boolean | undefined;
        }[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: string[];
        openModals: string[];
        unsavedModals: string[];
        leavePrompt: {
            modalId: string | null;
            resolve: (leave: boolean) => void;
        } | null;
        validLicense: boolean;
        queryStringParams: Record<string, string>;
        compiledQueryStringParams: string;
        lastRetrievedAt: number | null;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<NovaState>) => boolean;
    /**
     * Get the ID of the topmost modal, or `default` for a modal that doesn't use Nova's `Modal` component.
     */
    topmostModal: (state: {
        baseUri: string;
        currentUser: {
            [x: string]: unknown;
            id: number | string;
            name?: string | null | undefined;
            email?: string | null | undefined;
            avatar?: string | null | undefined;
            impersonating?: boolean | undefined;
        } | null;
        currentUserPasswordConfirmed: boolean | null;
        mainMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
        }[];
        userMenu: {
            key?: string | undefined;
            component: string;
            name: string;
            path: string | null;
            external?: boolean | undefined;
            target?: string | null | undefined;
            method?: string | undefined;
            data?: (Record<string, any> | null) | undefined;
            headers?: (Record<string, string> | null) | undefined;
            active?: boolean | undefined;
            icon?: string | undefined;
            badge?: {
                value: string;
                typeClass: string;
            } | null | undefined;
            deferredBadge?: string | null | undefined;
            badgePending?: boolean | undefined;
            badgePollingInterval?: number | null | undefined;
            collapsable?: boolean | undefined;
            collapsedByDefault?: boolean | undefined;
            items?: /*elided*/ any[] | undefined;
            prefetch?: boolean | undefined;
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
            prefetch?: boolean | undefined;
            promptableFilters?: boolean | undefined;
        }[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: string[];
        openModals: string[];
        unsavedModals: string[];
        leavePrompt: {
            modalId: string | null;
            resolve: (leave: boolean) => void;
        } | null;
        validLicense: boolean;
        queryStringParams: Record<string, string>;
        compiledQueryStringParams: string;
        lastRetrievedAt: number | null;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<NovaState>) => string;
    /**
     * Determine if the topmost modal can be closed without asking about its unsaved changes.
     */
    canLeaveModal(): boolean;
}, {
    /**
     * Update the timestamp the edit form sends Traffic Cop as `_retrieved_at`.
     *
     * Pass the `retrievedAt` the server returned. Without it (a field that
     * emits `file-deleted` with no payload), estimate the server's time from
     * the offset measured on the last server timestamp. The browser's clock
     * can be minutes off, which would reject the user's own saves or miss
     * real conflicts, so it is never used on its own.
     */
    updateLastRetrievedAtTimestamp(retrievedAt?: number): void;
    /**
     * Leave the page without asking about a form's changes, or about any form's without an ID.
     */
    allowLeavingForm(formId?: string | null): void;
    /**
     * Ask before leaving the page, until `allowLeavingForm()` is called with the same ID or without one.
     */
    preventLeavingForm(formId?: string): void;
    /**
     * Put a modal on top of the open ones.
     */
    openModal(modalId: string): void;
    /**
     * Forget a modal and its changes.
     */
    closeModal(modalId: string): void;
    forgetModalChanges(modalId: string): void;
    /**
     * Close the topmost modal without asking. It takes no ID, as the Vuex compatibility store passes it a payload.
     */
    allowLeavingModal(): void;
    /**
     * Ask before the topmost modal is closed.
     */
    preventLeavingModal(): void;
    /**
     * Ask the user whether to leave a form or modal with unsaved changes. A new question replaces an unanswered one.
     */
    confirmLeaving(modalId?: string | null): Promise<boolean>;
    /**
     * Answer the question once its modal is closed, so the modal it's about is the topmost one again.
     */
    answerLeavePrompt(leave: boolean): Promise<void>;
    toggleMainMenu(): void;
    login({ email, password, remember, }: {
        email: string;
        password: string;
        remember?: boolean;
    }): Promise<void>;
    logout(customLogoutPath?: string | null): Promise<string | null>;
    startImpersonating({ resource, resourceId, }: {
        resource: string;
        resourceId: string | number;
    }): Promise<void>;
    stopImpersonating(): Promise<void>;
    confirmedPasswordStatus(): Promise<void>;
    passwordConfirmed(): Promise<void>;
    passwordUnconfirmed(): Promise<void>;
    assignPropsFromInertia(): Promise<void>;
    fetchPolicies(): Promise<void>;
    syncQueryString(): Promise<void>;
    updateQueryString(value: Record<string, any>): Promise<{
        searchParams: URLSearchParams;
        nextUrl: string | null;
        page: Page;
    }>;
}>;
