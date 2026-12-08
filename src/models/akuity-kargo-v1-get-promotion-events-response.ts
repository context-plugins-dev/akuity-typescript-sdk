import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PromotionEventSchema,
  type AkuityKargoV1PromotionEvent,
} from "./akuity-kargo-v1-promotion-event.js";

export type AkuityKargoV1GetPromotionEventsResponse = {
  count?: string;
  fieldResult?: string[];
  promotionEvents?: AkuityKargoV1PromotionEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetPromotionEventsResponseSchema: Schema<AkuityKargoV1GetPromotionEventsResponse> =
  s.object<AkuityKargoV1GetPromotionEventsResponse>(
    {
      count: s.optional(s.string()),
      fieldResult: s.optional(s.array(s.string())),
      promotionEvents: s.optional(s.array(s.lazy(() => akuityKargoV1PromotionEventSchema))),
    },
    { additionalProperties: s.json() },
  );
