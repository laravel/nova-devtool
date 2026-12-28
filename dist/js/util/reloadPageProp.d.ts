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
 * @param {string} prop A dotted prop path, like `relationships.posts`.
 * @param {{ router?: object, data?: object, with?: string[], onCancelToken?: (token: { cancel: () => void }) => void }} options
 * @returns {Promise<any>} The prop's value, or `cancelled`.
 */
export default function reloadPageProp(prop: string, { router, data, with: extraProps, onCancelToken }?: {
    router?: object;
    data?: object;
    with?: string[];
    onCancelToken?: (token: {
        cancel: () => void;
    }) => void;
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
 * @param {string} prop A dotted prop path, like `relationships.posts`.
 * @param {{ data?: object, with?: string[], onCancelToken?: Function, onCancel?: Function, onSuccess: (value: any) => void, onError: (error: Error) => void }} options
 * @returns {object}
 */
export function reloadPagePropOptions(prop: string, { data, with: extraProps, onCancelToken, onCancel, onSuccess, onError }: {
    data?: object;
    with?: string[];
    onCancelToken?: Function;
    onCancel?: Function;
    onSuccess: (value: any) => void;
    onError: (error: Error) => void;
}): object;
/**
 * Create an axios-like error from a failed Inertia response.
 *
 * @param {{ status: number, data: string|object, headers: object }} response
 * @returns {Error}
 */
export function responseError(response: {
    status: number;
    data: string | object;
    headers: object;
}): Error;
/**
 * What a cancelled reload resolves with.
 */
export const cancelled: unique symbol;
