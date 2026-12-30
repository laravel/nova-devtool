/**
 * Ask before leaving a page whose form has unsaved changes, while `store.canLeaveForm` is false:
 *
 * - Inertia visits, such as links, are cancelled from Inertia's `before` event, and made again if the user agrees.
 * - Reloading, closing the tab and leaving Nova show the browser's own warning.
 * - Going back or forward can't be cancelled: the browser has already moved to the other history entry when
 *   `popstate` fires. This listener runs before Inertia's, which would replace the page, and returns to the form's
 *   entry while the user is asked. If they agree, it moves to the other entry again. It needs the Navigation API to
 *   know how far that is, and doesn't ask in browsers without it.
 *
 * Once the user agrees to a visit, the changes only stop counting when another page is shown: the user stays on the form
 * when the visit fails or is cancelled, and is asked again the next time.
 *
 * @param {object} options
 * @param {{ canLeaveForm: boolean, unsavedForms: string[], allowLeavingForm: Function }} options.store
 * @param {{ on: Function, visit: Function }} options.router
 * @param {() => Promise<boolean>} options.confirmLeaving
 * @param {(callback: (canLeave: boolean) => void) => void} options.observe Calls back as soon as `store.canLeaveForm` changes, the way the interface observes its store.
 */
export function guardUnsavedChanges({ store, router, confirmLeaving, observe, }: {
    store: {
        canLeaveForm: boolean;
        unsavedForms: string[];
        allowLeavingForm: Function;
    };
    router: {
        on: Function;
        visit: Function;
    };
    confirmLeaving: () => Promise<boolean>;
    observe: (callback: (canLeave: boolean) => void) => void;
}): void;
