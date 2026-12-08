import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceAppsetSecretResponse = {
  ownedByCluster?: string;
  secret?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceAppsetSecretResponseSchema: Schema<AkuityArgocdV1GetInstanceAppsetSecretResponse> =
  s.object<AkuityArgocdV1GetInstanceAppsetSecretResponse>(
    {
      ownedByCluster: s.optional(s.string()),
      secret: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
