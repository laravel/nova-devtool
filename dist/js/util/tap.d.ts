/**
 * Call the given callback with the given value, then return the value.
 */
declare const tap: <T>(value: T, callback: (value: T) => void) => T;
export default tap;
