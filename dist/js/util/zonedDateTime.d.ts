/**
 * Parse an ISO date and time, such as `2026-12-25T09:30:00+08:00`. One without an offset is a local time in the
 * given timezone, or in the browser's when there is none.
 *
 * @param {string|null|undefined} value
 * @param {string|null} timeZone
 * @returns {Date|null} `null` when the value isn't a date, or the timezone is unknown.
 */
export function parseDateTime(value: string | null | undefined, timeZone?: string | null): Date | null;
/**
 * Format a date as an ISO date and time with the timezone's offset, such as `2026-12-25T09:30:00.000+08:00`.
 *
 * @param {Date} date
 * @param {string|null} timeZone
 * @returns {string}
 * @throws {RangeError} When the timezone is unknown.
 */
export function toISOString(date: Date, timeZone?: string | null): string;
/**
 * Format a date as a `datetime-local` input holds it, in the given timezone: `Y-m-d\TH:i`, or `Y-m-d\TH:i:s` with
 * seconds.
 *
 * @param {Date} date
 * @param {string|null} timeZone
 * @param {{ seconds?: boolean }} options
 * @returns {string} An empty string when the timezone is unknown.
 */
export function toDateTimeLocal(date: Date, timeZone?: string | null, { seconds }?: {
    seconds?: boolean;
}): string;
