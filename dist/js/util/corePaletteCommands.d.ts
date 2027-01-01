import type { ResourceInformation } from '../../js/types/resource';
import type { PaletteCommand } from '../../js/util/paletteCommands';
interface PaletteAction {
    uriKey: string;
    name: string;
    authorizedToRun?: boolean | null;
    [key: string]: any;
}
/** The menu that runs the actions of an index. */
interface IndexActions {
    selectAction: (action: any) => void;
}
/** The menu of a detail page. */
interface DetailActions extends IndexActions {
    openDeleteModal: () => void;
    openRestoreModal: () => void;
    openForceDeleteModal: () => void;
}
/** Vue has a list of components for a ref in a loop. */
type FindActions<T = IndexActions> = () => T | T[] | null | undefined;
/** What the commands read of an index or lens. */
interface IndexView {
    resourceInformation?: Pick<ResourceInformation, 'label'> | null;
    shouldShowSelectAllCheckboxes: boolean;
    selectAllChecked: boolean;
    selectAllMatchingChecked: boolean;
    allMatchingResourceCount: number | null;
    selectedResources: unknown[];
    availableStandaloneActions: PaletteAction[];
    toggleSelectAll: () => void;
    toggleSelectAllMatching: () => void;
    deselectAllResources: () => void;
}
/** What the commands read of a detail page. */
interface DetailView {
    resourceName: string;
    resourceInformation?: Pick<ResourceInformation, 'singularLabel'> | null;
    resource: DetailRecord | null;
    shouldShowActionDropdown: boolean;
    canBeImpersonated: boolean;
    startImpersonating: (user: {
        resource: string;
        resourceId: any;
    }) => void;
    actions: PaletteAction[];
    viaResource?: string | null;
    viaResourceId?: string | number | null;
    viaRelationship?: string | null;
}
interface DetailRecord {
    id: {
        value?: any;
    };
    softDeleted?: boolean;
    authorizedToUpdate?: boolean;
    authorizedToReplicate?: boolean;
    authorizedToDelete?: boolean;
    authorizedToRestore?: boolean;
    authorizedToForceDelete?: boolean;
}
/**
 * The search palette's commands for a resource index or lens: selecting
 * the records on screen, and the standalone actions. `vm` is the Index or
 * Lens view of Vue, or an object of another theme with the properties read
 * here, and `standaloneActions` returns its standalone ActionDropdown.
 */
export declare function indexPaletteCommands(vm: IndexView, standaloneActions: FindActions): PaletteCommand[];
/**
 * The search palette's commands for a resource's detail page: the
 * buttons and menu of its toolbar. `vm` is the Detail view, and
 * `actionDropdown` returns its DetailActionDropdown.
 */
export declare function detailPaletteCommands(vm: DetailView, actionDropdown: FindActions<DetailActions>): PaletteCommand[];
export {};
