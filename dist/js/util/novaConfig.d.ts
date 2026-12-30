/**
 * Build Nova's config from an Inertia page's props.
 *
 * The server splits it in two: `novaConfig` holds what stays the same
 * between visits and is sent once (Inertia keeps it for later visits), and
 * `novaRequestConfig` holds what is resolved again on every visit. The
 * resources' per-visit information, such as `authorizedToCreate`, is merged
 * back into `resources`, so `Nova.config('resources')` keeps its shape.
 *
 * The main menu has its own prop, `novaMainMenu`, so it can be refreshed
 * without the rest of the page; its deferred badges come in `novaMenuBadges`.
 * Both end up in `mainMenu`.
 *
 * @param {{ novaConfig?: object, novaRequestConfig?: object, novaMainMenu?: Array<object>, novaMenuBadges?: object }} props
 * @param {object} [previous] The current config, for props a page leaves out.
 * @returns {object}
 */
export default function novaConfig(props: {
    novaConfig?: object;
    novaRequestConfig?: object;
    novaMainMenu?: Array<object>;
    novaMenuBadges?: object;
}, previous?: object): object;
/**
 * Build Nova's config from the first page, which Inertia's `@inertia`
 * directive puts in the document as JSON.
 *
 * @param {Document} [doc]
 * @returns {object}
 */
export function initialNovaConfig(doc?: Document): object;
