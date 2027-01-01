import type { Router } from '@inertiajs/core';
/** A component of Vue, or an object with what it has of Inertia. */
interface PageOwner {
    $page: {
        props?: Record<string, any>;
    } | null | undefined;
    $inertia: Pick<Router, 'replace'>;
}
/**
 * Take props from the component's Inertia page: get a copy of them, and remove them from the page and from its entry in
 * the browser's history.
 *
 * A form starts from them once. When the user goes back to its page, Inertia restores the props from the history, which
 * by then may have old values. Without them, the form knows to load them again.
 *
 * @returns The props that the page has.
 */
export default function takePageProps(vm: PageOwner, names: string[]): Record<string, any>;
export {};
