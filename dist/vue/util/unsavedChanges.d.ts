/**
 * Ask before leaving a page whose form has unsaved changes, while `store.canLeaveForm` is false.
 *
 * @param {object} options
 * @param {{ canLeaveForm: boolean, unsavedForms: string[], allowLeavingForm: Function }} options.store
 * @param {{ on: Function, visit: Function }} options.router
 * @param {() => Promise<boolean>} options.confirmLeaving
 */
export function guardUnsavedChanges(options: {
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
}): void;
