import { type PaletteCommand, type PaletteContext } from '../../js/util/paletteCommands';
export type { PaletteCommand, PaletteContext };
/**
 * The commands registered for the search palette's `/` menu, by key, in the
 * order they were registered.
 */
export declare const registeredCommands: import("vue").ShallowRef<Map<string, PaletteCommand>, Map<string, PaletteCommand>>;
/**
 * What the page on screen adds to the context the palette gives commands,
 * such as the index's `selectedResources`.
 */
export declare const paletteContext: import("vue").ShallowRef<Partial<PaletteContext>, Partial<PaletteContext>>;
export declare const registerCommands: (added: PaletteCommand[], options?: {
    prepend?: boolean;
}) => () => void, providePaletteContext: (added: Partial<PaletteContext>) => () => void;
