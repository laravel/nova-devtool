import type { HttpRequestConfig, HttpResponse } from '../../js/types/http';
import type { AvailableResources, SoftDeleteStatus } from '../../js/types/resource';
declare const _default: {
    fetchAvailableResources(resourceName: string, resourceId: string | number | null | undefined, fieldAttribute: string, options?: HttpRequestConfig): Promise<HttpResponse<AvailableResources>>;
    determineIfSoftDeletes(resourceName: string): Promise<HttpResponse<SoftDeleteStatus>>;
};
export default _default;
