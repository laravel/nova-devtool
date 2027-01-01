import { type UnsavedChangesOptions } from '../../js/util/unsavedChanges';
/**
 * Ask before leaving a page whose form has unsaved changes, while `store.canLeaveForm` is false.
 */
export declare function guardUnsavedChanges(options: Omit<UnsavedChangesOptions, 'observe'>): void;
