import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ItemRateLimiting = {
  backoffFactor?: number;
  baseDelay?: number;
  enabled?: boolean;
  failureCooldown?: number;
  maxDelay?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ItemRateLimitingSchema: Schema<AkuityArgocdV1ItemRateLimiting> =
  s.object<AkuityArgocdV1ItemRateLimiting>(
    {
      backoffFactor: s.optional(s.float64()),
      baseDelay: s.optional(s.int()),
      enabled: s.optional(s.boolean()),
      failureCooldown: s.optional(s.int()),
      maxDelay: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
