/** The page on screen, as commands receive it. */
export interface PaletteContext {
    component: string;
    resourceName: string | null;
    resourceId: string | number | null;
    lens: string | null;
    viaResource: string | null;
    viaResourceId: string | number | null;
    viaRelationship: string | null;
    selectedResources: (string | number)[] | 'all';
}
export interface PaletteCommand {
    /** Such as `acme-billing:sync-stripe`. */
    key: string;
    label: string;
    keywords?: string[];
    /** What it's listed under. */
    group?: string;
    icon?: string;
    when?: (context: PaletteContext) => boolean;
    url?: string | ((context: PaletteContext) => string | null);
    run?: (context: PaletteContext) => any;
}
export interface PaletteRegistry {
    registerCommands: (added: PaletteCommand[], options?: {
        prepend?: boolean;
    }) => () => void;
    providePaletteContext: (added: Partial<PaletteContext>) => () => void;
}
/**
 * Keep the commands and what the page adds to their context, each in
 * a `value` that it observes, such as a ref of Vue. Both are replaced on
 * every change, so the palette updates while it is open.
 *
 * @param commands  By key, in the order they were registered.
 * @param context  Such as the index's `selectedResources`.
 */
export declare function createPaletteRegistry(commands: {
    value: Map<string, PaletteCommand>;
}, context: {
    value: Partial<PaletteContext>;
}): PaletteRegistry;
/**
 * The registered commands listed for the given page context: those without
 * `when`, or whose `when` returns true.
 */
export declare function commandsFor(commands: Map<string, PaletteCommand>, context: PaletteContext): PaletteCommand[];
/**
 * The commands matching the query, best first: on their labels, or their
 * keywords. All of them, in order, for an empty query.
 */
export declare function matchCommands<T extends Pick<PaletteCommand, 'label' | 'keywords'>>(commands: T[], query: string): T[];
/**
 * Read a leading `/` that lists the palette's modes and the page's
 * commands, as in `/ go`. Returns the rest of the search (empty for a bare
 * `/`), or null when the search isn't one.
 */
export declare function parseModes(term: string): string | null;
