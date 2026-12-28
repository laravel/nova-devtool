export default tap;
/**
 * Call the given callback with the given value, then return the value.
 *
 * @template T
 * @param {T} value
 * @param {(value: T) => void} callback
 * @returns {T}
 */
declare function tap<T>(value: T, callback: (value: T) => void): T;
