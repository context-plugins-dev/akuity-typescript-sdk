import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesSecretsV1ClusterSecretMappingSchema,
  type AkuityTypesSecretsV1ClusterSecretMapping,
} from "./akuity-types-secrets-v1-cluster-secret-mapping.js";

export type AkuityTypesSecretsV1SecretsManagementConfig = {
  destinations?: AkuityTypesSecretsV1ClusterSecretMapping[];
  sources?: AkuityTypesSecretsV1ClusterSecretMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesSecretsV1SecretsManagementConfigSchema: Schema<AkuityTypesSecretsV1SecretsManagementConfig> =
  s.object<AkuityTypesSecretsV1SecretsManagementConfig>(
    {
      destinations: s.optional(s.array(s.lazy(() => akuityTypesSecretsV1ClusterSecretMappingSchema))),
      sources: s.optional(s.array(s.lazy(() => akuityTypesSecretsV1ClusterSecretMappingSchema))),
    },
    { additionalProperties: s.json() },
  );
