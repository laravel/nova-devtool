/**
 * Build the document's title, as plain text: the page's title, then the application's name.
 *
 * Laravel sends the whole title in the page's `pageTitle.browser` prop. A page that renders
 * its own `<Head title="...">`, such as a tool's, uses that title instead.
 *
 * Inertia escapes the result, as of 3.12. Earlier versions use it as HTML.
 *
 * @param {string|undefined} headTitle The title from the page's `<Head>`.
 * @param {{ props?: { pageTitle?: { browser: string, html: string|null } } }|undefined} page
 * @param {string} appName
 * @returns {string}
 */
export default function documentTitle(headTitle: string | undefined, page: {
    props?: {
        pageTitle?: {
            browser: string;
            html: string | null;
        };
    };
} | undefined, appName: string): string;
