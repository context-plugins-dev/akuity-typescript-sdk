import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PromotionStatSchema,
  type AkuityKargoV1PromotionStat,
} from "./akuity-kargo-v1-promotion-stat.js";

export type AkuityKargoV1GetPromotionStatsResponse = {
  promotionStats?: AkuityKargoV1PromotionStat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetPromotionStatsResponseSchema: Schema<AkuityKargoV1GetPromotionStatsResponse> =
  s.object<AkuityKargoV1GetPromotionStatsResponse>(
    {
      promotionStats: s.optional(s.array(s.lazy(() => akuityKargoV1PromotionStatSchema))),
    },
    { additionalProperties: s.json() },
  );
