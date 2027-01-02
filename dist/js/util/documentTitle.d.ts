/** The page's title, which Nova shares with every page. */
export interface PageTitle {
    browser: string;
    html: string | null;
}
interface PageWithTitle {
    pageTitle?: PageTitle;
    [key: string]: unknown;
}
/**
 * Build the document's title, as plain text: the page's title, then the application's name.
 *
 * Laravel sends the whole title in the page's `pageTitle.browser` prop. A page that renders
 * its own `<Head title="...">`, such as a tool's, uses that title instead.
 *
 * Inertia escapes the result, as of 3.12. Earlier versions use it as HTML.
 *
 * @param headTitle The title from the page's `<Head>`.
 */
export default function documentTitle(headTitle: string | undefined, page: {
    props?: PageWithTitle;
} | null | undefined, appName: string): string;
export {};
