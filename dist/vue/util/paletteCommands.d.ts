/**
 * Register commands for the search palette's `/` menu, replacing any with
 * the same key. Returns a function that unregisters them.
 *
 * Nova's own page commands pass `prepend`, so they're listed before those
 * the app and packages register.
 *
 * @param {Array<object>} commands
 * @param {{ prepend?: boolean }} [options]
 * @returns {() => void}
 */
export function registerCommands(commands: Array<object>, { prepend }?: {
    prepend?: boolean;
}): () => void;
/**
 * Set what the page on screen adds to the palette's command context.
 * Returns a function that removes it, unless another page has set its own
 * since.
 *
 * @param {object} context
 * @returns {() => void}
 */
export function providePaletteContext(context: object): () => void;
/**
 * The registered commands listed for the given page context: those without
 * `when`, or whose `when` returns true.
 *
 * @param {Map<string, object>} commands
 * @param {object} context
 * @returns {Array<object>}
 */
export function commandsFor(commands: Map<string, object>, context: object): Array<object>;
/**
 * The commands matching the query, best first: on their labels, or their
 * keywords. All of them, in order, for an empty query.
 *
 * @param {Array<object>} commands
 * @param {string} query
 * @returns {Array<object>}
 */
export function matchCommands(commands: Array<object>, query: string): Array<object>;
/**
 * Read a leading `/` that lists the palette's modes and the page's
 * commands, as in `/ go`. Returns the rest of the search (empty for a bare
 * `/`), or null when the search isn't one.
 *
 * @param {string} term
 * @returns {string|null}
 */
export function parseModes(term: string): string | null;
/**
 * The page on screen, as commands receive it.
 *
 * @typedef {{
 *   component: string,
 *   resourceName: string|null,
 *   resourceId: string|number|null,
 *   lens: string|null,
 *   viaResource: string|null,
 *   viaResourceId: string|number|null,
 *   viaRelationship: string|null,
 *   selectedResources: Array<string|number>|'all',
 * }} PaletteContext
 */
/**
 * @typedef {{
 *   key: string,
 *   label: string,
 *   keywords?: string[],
 *   group?: string,
 *   icon?: string,
 *   when?: (context: PaletteContext) => boolean,
 *   url?: string | ((context: PaletteContext) => string|null),
 *   run?: (context: PaletteContext) => any,
 * }} PaletteCommand
 */
/**
 * The commands registered for the search palette's `/` menu, by key, in the
 * order they were registered. Replaced on every change, so the palette
 * updates while it is open.
 *
 * @type {import('vue').ShallowRef<Map<string, object>>}
 */
export const registeredCommands: import("vue").ShallowRef<Map<string, object>>;
/**
 * What the page on screen adds to the context the palette gives commands,
 * such as the index's `selectedResources`.
 *
 * @type {import('vue').ShallowRef<object>}
 */
export const paletteContext: import("vue").ShallowRef<object>;
/**
 * The page on screen, as commands receive it.
 */
export type PaletteContext = {
    component: string;
    resourceName: string | null;
    resourceId: string | number | null;
    lens: string | null;
    viaResource: string | null;
    viaResourceId: string | number | null;
    viaRelationship: string | null;
    selectedResources: Array<string | number> | "all";
};
export type PaletteCommand = {
    key: string;
    label: string;
    keywords?: string[];
    group?: string;
    icon?: string;
    when?: (context: PaletteContext) => boolean;
    url?: string | ((context: PaletteContext) => string | null);
    run?: (context: PaletteContext) => any;
};
