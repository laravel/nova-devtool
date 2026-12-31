export type MediaKind = 'image' | 'audio' | 'video';
/**
 * Parse a `Content-Disposition` header into its type and filename.
 *
 * The UTF-8 `filename*` parameter (RFC 6266) is preferred over the plain `filename` fallback.
 */
export declare function parseContentDisposition(header?: string | null): {
    type: string | null;
    fileName: string | null;
};
/**
 * Determine the kind of media a MIME type can be shown as in the browser.
 */
export declare function mediaKind(mimeType?: string | null): MediaKind | null;
