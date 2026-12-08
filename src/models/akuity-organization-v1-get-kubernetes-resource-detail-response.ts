import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ClusterResourceSchema,
  type AkuityOrganizationV1ClusterResource,
} from "./akuity-organization-v1-cluster-resource.js";
import {
  akuityOrganizationV1PodInfoSchema,
  type AkuityOrganizationV1PodInfo,
} from "./akuity-organization-v1-pod-info.js";
import {
  akuityOrganizationV1ResourceReferenceInfoSchema,
  type AkuityOrganizationV1ResourceReferenceInfo,
} from "./akuity-organization-v1-resource-reference-info.js";
import {
  akuityTypesK8Sv1ResourceTypeSchema,
  type AkuityTypesK8SV1ResourceType,
} from "./akuity-types-k8-sv1-resource-type.js";

export type AkuityOrganizationV1GetKubernetesResourceDetailResponse = {
  childTypes?: AkuityTypesK8SV1ResourceType[];
  ownerInfo?: AkuityOrganizationV1ResourceReferenceInfo[];
  podInfo?: AkuityOrganizationV1PodInfo[];
  resource?: AkuityOrganizationV1ClusterResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesResourceDetailResponseSchema: Schema<AkuityOrganizationV1GetKubernetesResourceDetailResponse> =
  s.object<AkuityOrganizationV1GetKubernetesResourceDetailResponse>(
    {
      childTypes: s.optional(s.array(s.lazy(() => akuityTypesK8Sv1ResourceTypeSchema))),
      ownerInfo: s.optional(s.array(s.lazy(() => akuityOrganizationV1ResourceReferenceInfoSchema))),
      podInfo: s.optional(s.array(s.lazy(() => akuityOrganizationV1PodInfoSchema))),
      resource: s.optional(s.lazy(() => akuityOrganizationV1ClusterResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
