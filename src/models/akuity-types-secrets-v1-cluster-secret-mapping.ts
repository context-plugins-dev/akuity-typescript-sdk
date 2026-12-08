import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesSecretsV1ObjectSelectorSchema,
  type AkuityTypesSecretsV1ObjectSelector,
} from "./akuity-types-secrets-v1-object-selector.js";

export type AkuityTypesSecretsV1ClusterSecretMapping = {
  clusters?: AkuityTypesSecretsV1ObjectSelector;
  secrets?: AkuityTypesSecretsV1ObjectSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesSecretsV1ClusterSecretMappingSchema: Schema<AkuityTypesSecretsV1ClusterSecretMapping> =
  s.object<AkuityTypesSecretsV1ClusterSecretMapping>(
    {
      clusters: s.optional(s.lazy(() => akuityTypesSecretsV1ObjectSelectorSchema)),
      secrets: s.optional(s.lazy(() => akuityTypesSecretsV1ObjectSelectorSchema)),
    },
    { additionalProperties: s.json() },
  );
