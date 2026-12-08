import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1BucketRateLimitingSchema,
  type AkuityArgocdV1BucketRateLimiting,
} from "./akuity-argocd-v1-bucket-rate-limiting.js";
import {
  akuityArgocdV1ItemRateLimitingSchema,
  type AkuityArgocdV1ItemRateLimiting,
} from "./akuity-argocd-v1-item-rate-limiting.js";

export type AkuityArgocdV1AppReconciliationsRateLimiting = {
  bucketRateLimiting?: AkuityArgocdV1BucketRateLimiting;
  itemRateLimiting?: AkuityArgocdV1ItemRateLimiting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppReconciliationsRateLimitingSchema: Schema<AkuityArgocdV1AppReconciliationsRateLimiting> =
  s.object<AkuityArgocdV1AppReconciliationsRateLimiting>(
    {
      bucketRateLimiting: s.optional(s.lazy(() => akuityArgocdV1BucketRateLimitingSchema)),
      itemRateLimiting: s.optional(s.lazy(() => akuityArgocdV1ItemRateLimitingSchema)),
    },
    { additionalProperties: s.json() },
  );
