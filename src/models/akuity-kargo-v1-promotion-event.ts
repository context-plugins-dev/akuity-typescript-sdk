import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PromotionEventDetailsSchema,
  type AkuityKargoV1PromotionEventDetails,
} from "./akuity-kargo-v1-promotion-event-details.js";

export type AkuityKargoV1PromotionEvent = {
  details?: AkuityKargoV1PromotionEventDetails;
  endTime?: string;
  id?: string;
  instanceId?: string;
  promotionName?: string;
  resultMessage?: string;
  resultPhase?: string;
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1PromotionEventSchema: Schema<AkuityKargoV1PromotionEvent> =
  s.object<AkuityKargoV1PromotionEvent>(
    {
      details: s.optional(s.lazy(() => akuityKargoV1PromotionEventDetailsSchema)),
      endTime: s.optional(s.string()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      promotionName: s.optional(s.string()),
      resultMessage: s.optional(s.string()),
      resultPhase: s.optional(s.string()),
      startTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
