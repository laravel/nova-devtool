import type { ReloadOptions, Router } from '@inertiajs/core';
interface ReloadPropOptions {
    data?: ReloadOptions['data'];
    /** The other props of the page to load in the same request. */
    with?: string[];
    onCancelToken?: (token: {
        cancel: () => void;
    }) => void;
}
interface ReloadPropCallbacks extends ReloadPropOptions {
    onCancel?: () => void;
    onSuccess: (value: any) => void;
    onError: (error: Error) => void;
}
/**
 * What a cancelled reload resolves with.
 */
export declare const cancelled: unique symbol;
/**
 * Reload one prop of the current Inertia page and resolve with its value.
 *
 * The page's URL is left alone: it already holds the state the reload sends
 * in `data`, and other parts of the page keep their own parameters in it.
 *
 * A failed response rejects with an error shaped like an axios error, with
 * the response's `status` and parsed `data`, so the same error handling
 * works for both.
 *
 * Pass the component's router (`this.$inertia`), so this module doesn't load
 * Inertia itself: mixins that third-party packages import use it.
 *
 * @param prop A dotted prop path, like `relationships.posts`.
 * @returns The prop's value, or `cancelled`.
 */
export default function reloadPageProp(prop: string, { router, data, with: extraProps, onCancelToken, }?: ReloadPropOptions & {
    router?: Pick<Router, 'reload'>;
}): Promise<any>;
/**
 * Build the visit options that reload one prop of the current Inertia page,
 * for `router.reload()` or a `router.poll()`.
 *
 * `onSuccess` gets the prop's value, and `onError` an error shaped like an
 * axios error (see `reloadPageProp`). Inertia's error page is never shown.
 *
 * The prop is reset rather than merged: a scroll prop, such as an index's
 * resources with "load-more" pagination, would otherwise append the reloaded
 * resources to the ones already loaded.
 *
 * `with` names the page's other props to reload in the same request.
 *
 * @param prop A dotted prop path, like `relationships.posts`.
 */
export declare function reloadPagePropOptions(prop: string, { data, with: extraProps, onCancelToken, onCancel, onSuccess, onError, }: ReloadPropCallbacks): ReloadOptions;
/**
 * Create an axios-like error from a failed Inertia response.
 */
export declare function responseError(response: {
    status: number;
    data: any;
    headers?: object;
}): Error & {
    response: {
        status: number;
        data: any;
        headers: any;
    };
};
export {};
