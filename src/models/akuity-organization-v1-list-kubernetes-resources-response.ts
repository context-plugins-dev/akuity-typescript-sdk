import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ClusterResourceSchema,
  type AkuityOrganizationV1ClusterResource,
} from "./akuity-organization-v1-cluster-resource.js";

export type AkuityOrganizationV1ListKubernetesResourcesResponse = {
  count?: number;
  resources?: AkuityOrganizationV1ClusterResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesResourcesResponseSchema: Schema<AkuityOrganizationV1ListKubernetesResourcesResponse> =
  s.object<AkuityOrganizationV1ListKubernetesResourcesResponse>(
    {
      count: s.optional(s.int()),
      resources: s.optional(s.array(s.lazy(() => akuityOrganizationV1ClusterResourceSchema))),
    },
    { additionalProperties: s.json() },
  );
