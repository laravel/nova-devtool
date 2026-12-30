export const useNovaStore: import("pinia").StoreDefinition<"nova", {
    baseUri: string;
    currentUser: any;
    currentUserPasswordConfirmed: any;
    mainMenu: any[];
    userMenu: any[];
    breadcrumbs: any[];
    resources: any[];
    version: string;
    mainMenuShown: boolean;
    unsavedForms: any[];
    openModals: any[];
    unsavedModals: any[];
    leavePrompt: any;
    validLicense: boolean;
    queryStringParams: {};
    compiledQueryStringParams: string;
    lastRetrievedAt: any;
    serverClockOffset: number;
}, {
    /**
     * Determine if the current user recently confirmed their password.
     */
    isPasswordConfirmed: (state: {
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<{
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    }>) => any;
    currentVersion: (state: {
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<{
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    }>) => string;
    /**
     * Determine if the page can be left without asking about a form's unsaved changes.
     */
    canLeaveForm: (state: {
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<{
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    }>) => boolean;
    /**
     * Get the ID of the topmost modal, or `default` for a modal that doesn't use Nova's `Modal` component.
     */
    topmostModal: (state: {
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    } & import("pinia").PiniaCustomStateProperties<{
        baseUri: string;
        currentUser: any;
        currentUserPasswordConfirmed: any;
        mainMenu: any[];
        userMenu: any[];
        breadcrumbs: any[];
        resources: any[];
        version: string;
        mainMenuShown: boolean;
        unsavedForms: any[];
        openModals: any[];
        unsavedModals: any[];
        leavePrompt: any;
        validLicense: boolean;
        queryStringParams: {};
        compiledQueryStringParams: string;
        lastRetrievedAt: any;
        serverClockOffset: number;
    }>) => any;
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
     *
     * @param {number|undefined} retrievedAt
     */
    updateLastRetrievedAtTimestamp(retrievedAt: number | undefined): void;
    /**
     * Leave the page without asking about a form's changes, or about any form's without an ID.
     *
     * @param {string|null} [formId=null]
     */
    allowLeavingForm(formId?: string | null): void;
    /**
     * Ask before leaving the page, until `allowLeavingForm()` is called with the same ID or without one.
     *
     * @param {string} [formId='default']
     */
    preventLeavingForm(formId?: string): void;
    /**
     * Put a modal on top of the open ones.
     *
     * @param {string} modalId
     */
    openModal(modalId: string): void;
    /**
     * Forget a modal and its changes.
     *
     * @param {string} modalId
     */
    closeModal(modalId: string): void;
    /**
     * @param {string} modalId
     */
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
     *
     * @param {string|null} [modalId=null]
     * @returns {Promise<boolean>}
     */
    confirmLeaving(modalId?: string | null): Promise<boolean>;
    /**
     * Answer the question once its modal is closed, so the modal it's about is the topmost one again.
     *
     * @param {boolean} leave
     */
    answerLeavePrompt(leave: boolean): Promise<void>;
    toggleMainMenu(): void;
    login({ email, password, remember }: {
        email: any;
        password: any;
        remember: any;
    }): Promise<void>;
    logout(customLogoutPath: any): Promise<any>;
    startImpersonating({ resource, resourceId }: {
        resource: any;
        resourceId: any;
    }): Promise<void>;
    stopImpersonating(): Promise<void>;
    confirmedPasswordStatus(): Promise<void>;
    passwordConfirmed(): Promise<void>;
    passwordUnconfirmed(): Promise<void>;
    assignPropsFromInertia(): Promise<void>;
    fetchPolicies(): Promise<void>;
    syncQueryString(): Promise<void>;
    updateQueryString(value: any): Promise<{
        searchParams: URLSearchParams;
        nextUrl: string;
        page: import("@inertiajs/core").Page<import("@inertiajs/core").PageProps>;
    }>;
}>;
