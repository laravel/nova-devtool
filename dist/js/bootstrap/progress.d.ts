import type { NovaProgress } from '../../js/types/nova';
/**
 * Nova's progress bar (`Nova.$progress`): the NProgress API that tools,
 * cards and fields use, driving Inertia's built-in progress bar, so page
 * visits and Nova's own requests share one bar.
 */
export declare function createProgress(): NovaProgress;
