import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClusterCompatibility = {
  ipv6Only?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterCompatibilitySchema: Schema<AkuityArgocdV1ClusterCompatibility> =
  s.object<AkuityArgocdV1ClusterCompatibility>(
    {
      ipv6Only: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
