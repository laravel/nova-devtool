/**
 * Resolve with the promise's result, but not before the delay in milliseconds has passed.
 */
export default function minimum<T>(originalPromise: Promise<T>, delay?: number): Promise<T>;
