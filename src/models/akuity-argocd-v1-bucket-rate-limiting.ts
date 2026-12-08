import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1BucketRateLimiting = {
  bucketQps?: number;
  bucketSize?: number;
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1BucketRateLimitingSchema: Schema<AkuityArgocdV1BucketRateLimiting> =
  s.object<AkuityArgocdV1BucketRateLimiting>(
    {
      bucketQps: s.optional(s.int()),
      bucketSize: s.optional(s.int()),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
