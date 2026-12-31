interface DependentFieldSync {
    endpoint: string;
    params: Record<string, any>;
    /** The key of the field's component. */
    component: string;
    /** Read when the batch is sent. */
    values: () => Record<string, any>;
}
/**
 * The time in milliseconds a sync waits for other fields to join the batch.
 */
export declare const SYNC_QUEUE_DELAY = 50;
/**
 * Queue a dependent field sync.
 */
export declare function queueDependentFieldSync({ endpoint, params, component, values, }: DependentFieldSync): Promise<any>;
export {};
