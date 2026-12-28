/**
 * Format a date for display in the browser's locale with `Intl.DateTimeFormat`. Only the displayed text is
 * formatted: the field's value stays an ISO string.
 *
 * @param {string} value An ISO date, such as `2026-12-25`; only its calendar date is shown.
 * @returns {string}
 */
export function formatDate(value: string): string;
/**
 * Format a date and time for display in the browser's locale with `Intl.DateTimeFormat`, in the given timezone. Only
 * the displayed text is formatted: the field's value stays an ISO string.
 *
 * @param {string} value An ISO date and time.
 * @param {string|null} timeZone
 * @returns {string}
 */
export function formatDateTime(value: string, timeZone?: string | null): string;
