import type { ResourceInformation } from '../../js/types/resource';
export declare function useResourceInformation(): {
    resourceInformation: (resourceName?: string | null) => ResourceInformation | null;
    viaResourceInformation: (viaRelation?: string | null) => ResourceInformation | null;
    authorizedToCreate: (resourceName: string, relationshipType?: string | null) => boolean;
};
