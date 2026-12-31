import type { MenuBadge, MenuItem } from '../../js/types/menu';
import type { ResourceInformation } from '../../js/types/resource';
/** What `Nova.config()` reads. */
export type NovaConfig = Record<string, any>;
/** The props of a page that Nova's config is made of. */
interface ConfigProps {
    novaConfig?: Record<string, any>;
    novaRequestConfig?: {
        /** By the resource's URI key. */
        resourceRequestInformation?: Record<string, Partial<ResourceInformation>>;
        [key: string]: any;
    };
    novaMainMenu?: MenuItem[] | null;
    novaMenuBadges?: Record<string, MenuBadge | null>;
}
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
 * @param previous The current config, for props a page leaves out.
 */
export default function novaConfig(props: ConfigProps, previous?: NovaConfig): NovaConfig;
/**
 * Build Nova's config from the first page, which Inertia's `@inertia`
 * directive puts in the document as JSON.
 */
export declare function initialNovaConfig(doc?: Document): NovaConfig;
export {};
