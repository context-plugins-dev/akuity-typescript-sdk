import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1CustomDeprecatedApi = {
  apiVersion?: string;
  deprecatedInKubernetesVersion?: string;
  newApiVersion?: string;
  unavailableInKubernetesVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CustomDeprecatedApiSchema: Schema<AkuityArgocdV1CustomDeprecatedApi> =
  s.object<AkuityArgocdV1CustomDeprecatedApi>(
    {
      apiVersion: s.optional(s.string()),
      deprecatedInKubernetesVersion: s.optional(s.string()),
      newApiVersion: s.optional(s.string()),
      unavailableInKubernetesVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
