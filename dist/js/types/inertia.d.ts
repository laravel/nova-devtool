import type { Page, Router } from '@inertiajs/core';
/** What has Inertia's page and router, as each component of Vue does. */
export interface InertiaComponent {
    $page: Page;
    $inertia: Router;
}
