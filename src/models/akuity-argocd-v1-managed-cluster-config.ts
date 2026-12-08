import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ManagedClusterConfig = {
  secretKey?: string;
  secretName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ManagedClusterConfigSchema: Schema<AkuityArgocdV1ManagedClusterConfig> =
  s.object<AkuityArgocdV1ManagedClusterConfig>(
    {
      secretKey: s.optional(s.string()),
      secretName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
