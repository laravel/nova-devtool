/**
 * Parse a `Content-Disposition` header into its type and filename.
 *
 * The UTF-8 `filename*` parameter (RFC 6266) is preferred over the plain `filename` fallback.
 *
 * @param {string|null|undefined} header
 * @returns {{ type: string|null, fileName: string|null }}
 */
export function parseContentDisposition(header: string | null | undefined): {
    type: string | null;
    fileName: string | null;
};
/**
 * Determine the kind of media a MIME type can be shown as in the browser.
 *
 * @param {string|null|undefined} mimeType
 * @returns {'image'|'audio'|'video'|null}
 */
export function mediaKind(mimeType: string | null | undefined): "image" | "audio" | "video" | null;
