import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ClusterSecretMappingSchema,
  type AkuityArgocdV1ClusterSecretMapping,
} from "./akuity-argocd-v1-cluster-secret-mapping.js";

export type AkuityArgocdV1SecretsManagementConfig = {
  destinations?: AkuityArgocdV1ClusterSecretMapping[];
  sources?: AkuityArgocdV1ClusterSecretMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SecretsManagementConfigSchema: Schema<AkuityArgocdV1SecretsManagementConfig> =
  s.object<AkuityArgocdV1SecretsManagementConfig>(
    {
      destinations: s.optional(s.array(s.lazy(() => akuityArgocdV1ClusterSecretMappingSchema))),
      sources: s.optional(s.array(s.lazy(() => akuityArgocdV1ClusterSecretMappingSchema))),
    },
    { additionalProperties: s.json() },
  );
