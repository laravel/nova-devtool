/**
 * Queue a dependent field sync.
 *
 * @param {object} sync
 * @param {string} sync.endpoint
 * @param {{[key: string]: any}} sync.params
 * @param {string} sync.component
 * @param {() => {[key: string]: any}} sync.values  Read when the batch is sent
 * @returns {Promise<object|null>}
 */
export function queueDependentFieldSync({ endpoint, params, component, values, }: {
    endpoint: string;
    params: {
        [key: string]: any;
    };
    component: string;
    values: () => {
        [key: string]: any;
    };
}): Promise<object | null>;
/**
 * The time in milliseconds a sync waits for other fields to join the batch.
 */
export const SYNC_QUEUE_DELAY: 50;
