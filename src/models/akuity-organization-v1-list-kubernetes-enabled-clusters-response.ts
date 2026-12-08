import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EnabledClusterSchema,
  type AkuityOrganizationV1EnabledCluster,
} from "./akuity-organization-v1-enabled-cluster.js";

export type AkuityOrganizationV1ListKubernetesEnabledClustersResponse = {
  clusters?: AkuityOrganizationV1EnabledCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesEnabledClustersResponseSchema: Schema<AkuityOrganizationV1ListKubernetesEnabledClustersResponse> =
  s.object<AkuityOrganizationV1ListKubernetesEnabledClustersResponse>(
    {
      clusters: s.optional(s.array(s.lazy(() => akuityOrganizationV1EnabledClusterSchema))),
    },
    { additionalProperties: s.json() },
  );
