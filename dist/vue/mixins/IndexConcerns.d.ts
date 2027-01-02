declare namespace _default {
    let mixins: ({
        created(): Promise<void>;
        methods: {
            pushAfterUpdatingQueryString(value: any): Promise<any>;
            syncQueryString: () => Promise<void>;
            updateQueryString: (value: Record<string, any>) => Promise<{
                searchParams: URLSearchParams;
                nextUrl: string | null;
                page: import("@inertiajs/core").Page;
            }>;
        };
        computed: import("pinia")._MapStateReturn<import("../store/nova").NovaState, {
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
            } & import("pinia").PiniaCustomStateProperties<import("../store/nova").NovaState>) => boolean;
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
            } & import("pinia").PiniaCustomStateProperties<import("../store/nova").NovaState>) => string;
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
            } & import("pinia").PiniaCustomStateProperties<import("../store/nova").NovaState>) => boolean;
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
            } & import("pinia").PiniaCustomStateProperties<import("../store/nova").NovaState>) => string;
            canLeaveModal(): boolean;
        }, "queryStringParams">;
    } | {
        props: {
            filtersProp: {
                type: StringConstructor;
                default: any;
            };
        };
        data: () => {
            filterHasLoaded: boolean;
            filterIsActive: boolean;
            filtersAreApplied: boolean;
            trashed: string;
        };
        watch: {
            encodedFilters(newValue: any, oldValue: any): void;
        };
        created(): void;
        beforeUnmount(): void;
        methods: {
            clearSelectedFilters(lens: string | null): Promise<void>;
            filterChanged(): void;
            trashedChanged(trashedStatus: string): void;
            initializeFilters(lens: string | null): Promise<void>;
            getFiltersFromInertia(): Promise<object[] | null>;
            initializeState(lens: string | null): Promise<void>;
        };
        computed: {
            inertiaFiltersProp(): string | null;
            filterStore(): string;
            filterParameter(): string;
            trashedParameter(): string;
            encodedFilters(): string;
        };
    })[];
    let props: {
        field: {
            type: ObjectConstructor;
        };
        perPageOptions: {
            type: ArrayConstructor;
            required: boolean;
        };
        /** The Inertia page prop holding the resource's lenses. Without it, they load over XHR. */
        lensesProp: {
            type: StringConstructor;
            default: any;
        };
        resourceName: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        viaResource: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        viaResourceId: {
            type: (NumberConstructor | StringConstructor)[];
            default: any;
            required: boolean;
        };
        viaRelationship: {
            type: StringConstructor;
            default: any;
            required: boolean;
        };
        relationshipType: {
            type: StringConstructor;
            default: string;
            required: boolean;
        };
        disablePagination: {
            type: BooleanConstructor;
            default: boolean;
            required: boolean;
        };
    };
    function provide(): {
        resourceHasId: import("vue").ComputedRef<any>;
        authorizedToViewAnyResources: import("vue").ComputedRef<any>;
        authorizedToUpdateAnyResources: import("vue").ComputedRef<any>;
        authorizedToDeleteAnyResources: import("vue").ComputedRef<any>;
        authorizedToRestoreAnyResources: import("vue").ComputedRef<any>;
        selectedResourcesCount: import("vue").ComputedRef<any>;
        selectAllChecked: import("vue").ComputedRef<any>;
        selectAllMatchingChecked: import("vue").ComputedRef<any>;
        selectAllOrSelectAllMatchingChecked: import("vue").ComputedRef<any>;
        selectAllAndSelectAllMatchingChecked: import("vue").ComputedRef<any>;
        selectAllIndeterminate: import("vue").ComputedRef<any>;
        orderByParameter: import("vue").ComputedRef<any>;
        orderByDirectionParameter: import("vue").ComputedRef<any>;
    };
    function data(): {
        initialLoading: boolean;
        loading: boolean;
        actions: any[];
        pivotActions: any;
        resourceHasActions: boolean;
        resourceHasSoleActions: boolean;
        allMatchingResourceCount: number;
        authorizedToRelate: boolean;
        canceller: any;
        currentPageLoadMore: any;
        deleteModalOpen: boolean;
        orderBy: string;
        orderByDirection: string;
        resourceHasId: boolean;
        resourceResponse: any;
        resourceResponseError: any;
        resources: any[];
        search: string;
        selectAllMatchingResources: boolean;
        selectedResources: any[];
        lastToggledResource: any;
        softDeletes: boolean;
        lenses: any[];
        usedInitialLenses: boolean;
    };
    function created(): Promise<void>;
    function beforeUnmount(): void;
    namespace methods {
        /**
         * Get the lenses available for the current resource: those of the page first, and from then on its reloaded prop,
         * such as after one was renamed. Without that prop, they load over XHR.
         */
        function getLenses(): Promise<void>;
        /**
         * Show the given lenses in the order of the page's layout.
         *
         * @param {object[]} lenses
         */
        function applyLenses(lenses: object[]): void;
        /**
         * Handle resources loaded event.
         */
        function handleResourcesLoaded(): void;
        /**
         * Select all of the available resources
         */
        function selectAllResources(): void;
        /**
         * Toggle the selection of all resources.
         *
         * @param {Event} e
         */
        function toggleSelectAll(e: Event): void;
        /**
         * Toggle the selection of all matching resources in the database.
         *
         * @param {Event} e
         */
        function toggleSelectAllMatching(e: Event): void;
        /**
         * Deselect all selections
         *
         * @param {Event} e
         */
        function deselectAllResources(e: Event): void;
        /**
         * Toggle the selection of the given resource. With `extend`, every resource between it and the last toggled one
         * gets the same state.
         *
         * @param {object} resource
         * @param {boolean} extend
         */
        function updateSelectionStatus(resource: object, extend?: boolean): void;
        /**
         * Get the resources from the last toggled one to the given one, or only the given one when the last toggled one
         * is no longer listed.
         *
         * @param {object} resource
         * @returns {object[]}
         */
        function resourcesUpTo(resource: object): object[];
        /**
         * Clear the selected resources and the "select all" states.
         */
        function clearResourceSelections(): void;
        /**
         * Sort the resources by the given field.
         *
         * @param {string} field
         */
        function orderByField(field: string): void;
        /**
         * Reset the order by to its default state.
         *
         * @param {string} field
         */
        function resetOrderBy(field: string): void;
        /**
         * Sync the current search value from the query string.
         */
        function initializeSearchFromQueryString(): void;
        /**
         * Sync the current order by values from the query string.
         */
        function initializeOrderingFromQueryString(): void;
        /**
         * Sync the trashed state values from the query string.
         */
        function initializeTrashedFromQueryString(): void;
        /**
         * Update the per page parameter in the query string.
         *
         * @param {number} perPage
         */
        function updatePerPageChanged(perPage: number): void;
        /**
         * Select the next page.
         *
         * @param {number} page
         */
        function selectPage(page: number): void;
        /**
         * Sync the per page values from the query string.
         */
        function initializePerPageFromQueryString(): void;
        /**
         * Close the delete modal.
         */
        function closeDeleteModal(): void;
        /**
         * Execute a search against the resource.
         */
        function performSearch(): void;
        function handleActionExecuted(): void;
    }
    namespace computed {
        /**
         * Determibne the resource initial per page.
         *
         * @return {int|null}
         */
        function initialPerPage(): int | null;
        /**
         * Determine if the resource has any filters.
         *
         * @returns {boolean}
         */
        function hasFilters(): boolean;
        /**
         * Determine if any filter, the trashed filter included, is changed from its default.
         */
        function hasAppliedFilters(): boolean;
        /**
         * Get the name of the page query string variable.
         *
         * @returns {string}
         */
        function pageParameter(): string;
        /**
         * Determine if all resources are selected on the page.
         *
         * @returns {boolean}
         */
        function selectAllChecked(): boolean;
        /**
         * Determine if Select All Dropdown state is indeterminate.
         *
         * @returns {boolean}
         */
        function selectAllIndeterminate(): boolean;
        /**
         * @returns {boolean}
         */
        function selectAllAndSelectAllMatchingChecked(): boolean;
        /**
         * @returns {boolean}
         */
        function selectAllOrSelectAllMatchingChecked(): boolean;
        /**
         * Determine if all matching resources are selected.
         *
         * @returns {boolean}
         */
        function selectAllMatchingChecked(): boolean;
        /**
         * Get the IDs for the selected resources.
         *
         * @returns {int[]|string[]}
         */
        function selectedResourceIds(): int[] | string[];
        /**
         * Get the Pivot IDs for the selected resources.
         *
         * @returns {int[]|string[]|null[]}
         */
        function selectedPivotIds(): int[] | string[] | null[];
        /**
         * Get the current search value from the query string.
         *
         * @returns {string}
         */
        function currentSearch(): string;
        /**
         * Get the current order by value from the query string.
         *
         * @returns {string}
         */
        function currentOrderBy(): string;
        /**
         * Get the current order by direction from the query string.
         *
         * @returns {string|null}
         */
        function currentOrderByDirection(): string | null;
        /**
         * Get the current trashed constraint value from the query string.
         *
         * @returns {string}
         */
        function currentTrashed(): string;
        /**
         * Determine if the current resource listing is via a many-to-many relationship.
         *
         * @returns {boolean}
         */
        function viaManyToMany(): boolean;
        /**
         * Determine if the index is a relation field.
         *
         * @returns {boolean}
         */
        function isRelation(): boolean;
        /**
         * Get the singular name for the resource.
         *
         * @returns {string|null}
         */
        function singularName(): string | null;
        /**
         * Determine if there are any resources for the view.
         *
         * @returns {boolean}
         */
        function hasResources(): boolean;
        /**
         * Determine if there any lenses for this resource.
         *
         * @returns {boolean}
         */
        function hasLenses(): boolean;
        /**
         * Determine if the resource should show any cards.
         *
         * @returns {boolean}
         */
        function shouldShowCards(): boolean;
        /**
         * The progress metrics, small enough to sit beside the index title.
         *
         * @returns {Array}
         */
        function titleMetrics(): any[];
        /**
         * The cards shown in the grid below the index title.
         *
         * @returns {Array}
         */
        function gridCards(): any[];
        /**
         * Determine whether to show the select all election checkboxes for resources.
         *
         * @returns {boolean}
         */
        function shouldShowSelectAllCheckboxes(): boolean;
        /**
         * Determine whether to show the selection checkboxes for resources.
         *
         * @returns {boolean}
         */
        function shouldShowCheckboxes(): boolean;
        /**
         * Determine whether the delete menu should be shown to the user.
         *
         * @returns {boolean}
         */
        function shouldShowDeleteMenu(): boolean;
        /**
         * Determine if any selected resources may be deleted.
         *
         * @returns {boolean}
         */
        function authorizedToDeleteSelectedResources(): boolean;
        /**
         * Determine if any selected resources may be force deleted.
         *
         * @returns {boolean}
         */
        function authorizedToForceDeleteSelectedResources(): boolean;
        /**
         * Determine if the user is authorized to view any listed resource.
         *
         * @returns {boolean}
         */
        function authorizedToViewAnyResources(): boolean;
        /**
         * Determine if the user is authorized to view any listed resource.
         *
         * @returns {boolean}
         */
        function authorizedToUpdateAnyResources(): boolean;
        /**
         * Determine if the user is authorized to delete any listed resource.
         *
         * @returns {boolean}
         */
        function authorizedToDeleteAnyResources(): boolean;
        /**
         * Determine if the user is authorized to force delete any listed resource.
         *
         * @returns {boolean}
         */
        function authorizedToForceDeleteAnyResources(): boolean;
        /**
         * Determine if any selected resources may be restored.
         *
         * @returns {boolean}
         */
        function authorizedToRestoreSelectedResources(): boolean;
        /**
         * Determine if the user is authorized to restore any listed resource.
         *
         * @returns {boolean}
         */
        function authorizedToRestoreAnyResources(): boolean;
        /**
         * Return the initial encoded filters from the query string.
         *
         * @param {string}
         */
        function initialEncodedFilters(): any;
        /**
         * Return the pagination component for the resource.
         *
         * @param {string}
         */
        function paginationComponent(): string;
        /**
         * Get the options of Inertia's `<InfiniteScroll>` component for this
         * index, when the page loads the next page into its scroll prop.
         *
         * The "load-more" pagination loads the next page with its button, and
         * "infinite-scroll" pagination as the index's footer scrolls into view.
         *
         * @returns {{ data: string, manual: boolean, params: object }|null}
         */
        function infiniteScroll(): {
            data: string;
            manual: boolean;
            params: object;
        } | null;
        /**
         * Determine if the index shows more than one page of resources, after
         * loading more.
         *
         * @returns {boolean}
         */
        function hasLoadedMorePages(): boolean;
        /**
         * Determine if the resources has a next page.
         *
         * @param {boolean}
         */
        function hasNextPage(): boolean;
        /**
         * Determine if the resources has a previous page.
         *
         * @param {boolean}
         */
        function hasPreviousPage(): boolean;
        /**
         * Return the total pages for the resource.
         *
         * @param {number}
         */
        function totalPages(): number;
        /**
         * Return the resource count label.
         *
         * @param {string}
         */
        function resourceCountLabel(): string;
        /**
         * Get the current per page value from the query string.
         *
         * @param {number}
         */
        function currentPerPage(): any;
        /**
         * Get the default label for the create button.
         *
         * @returns {string}
         */
        function createButtonLabel(): string;
        /**
         * Build the resource request query string.
         *
         * @returns {{[key: string]: any}}
         */
        function resourceRequestQueryString(): {
            [key: string]: any;
        };
        /**
         * Determine if the action selector should be shown.
         *
         * @param {boolean}
         */
        function shouldShowActionSelector(): true | (() => boolean);
        /**
         * Determine if the view is a resource index or a lens.
         *
         * @param {boolean}
         */
        function isLensView(): boolean;
        /**
         * Determine whether the pagination component should be shown.
         *
         * @param {boolean}
         */
        function shouldShowPagination(): () => boolean;
        /**
         * Return the current count of all resources
         *
         * @param {number}
         */
        function currentResourceCount(): any;
        /**
         * Get the name of the search query string variable.
         *
         * @param {string}
         */
        function searchParameter(): string;
        /**
         * Get the name of the order by query string variable.
         *
         * @param {string}
         */
        function orderByParameter(): string;
        /**
         * Get the name of the order by direction query string variable.
         *
         * @param {string}
         */
        function orderByDirectionParameter(): string;
        /**
         * Get the name of the per page query string variable.
         *
         * @param {string}
         */
        function perPageParameter(): string;
        /**
         * Determine whether there are any standalone actions.
         *
         * @returns {boolean}
         */
        function haveStandaloneActions(): boolean;
        /**
         * Return the available actions.
         *
         * @returns {object[]}
         */
        function availableActions(): object[];
        /**
         * Determine if the resource has any pivot actions available.
         *
         * @returns {boolean}
         */
        function hasPivotActions(): boolean;
        /**
         * Get the name of the pivot model for the resource.
         *
         * @returns {string}
         */
        function pivotName(): string;
        /**
         * Determine if the resource has any actions available.
         *
         * @returns {boolean}
         */
        function actionsAreAvailable(): boolean;
        /**
         * Get all of the actions available to the resource.
         *
         * @returns {object[]}
         */
        function allActions(): object[];
        /**
         * Get all of the standalon actions available to the resource.
         *
         * @returns {object[]}
         */
        function availableStandaloneActions(): object[];
        /**
         * Get the selected resources for the action selector.
         *
         * @returns {string|string[]|int[]}
         */
        function selectedResourcesForActionSelector(): string | string[] | int[];
    }
}
export default _default;
