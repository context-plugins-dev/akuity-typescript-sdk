import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ClusterResourceSchema,
  type AkuityOrganizationV1ClusterResource,
} from "./akuity-organization-v1-cluster-resource.js";

export type AkuityOrganizationV1GetKubernetesManifestResponse = {
  object?: Record<string, unknown>;
  resource?: AkuityOrganizationV1ClusterResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesManifestResponseSchema: Schema<AkuityOrganizationV1GetKubernetesManifestResponse> =
  s.object<AkuityOrganizationV1GetKubernetesManifestResponse>(
    {
      object: s.optional(s.record(s.string(), s.unknown())),
      resource: s.optional(s.lazy(() => akuityOrganizationV1ClusterResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
