import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1OperationInitiatorSchema,
  type AkuityKargoV1OperationInitiator,
} from "./akuity-kargo-v1-operation-initiator.js";

export type AkuityKargoV1PromotionEventDetails = {
  freightAlias?: string;
  freightCreationTime?: string;
  freightName?: string;
  initiatedBy?: AkuityKargoV1OperationInitiator;
  miscellaneous?: Record<string, unknown>;
  project?: string;
  promotionStatus?: string;
  stage?: string;
  verificationEndTime?: string;
  verificationStartTime?: string;
  verificationStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1PromotionEventDetailsSchema: Schema<AkuityKargoV1PromotionEventDetails> =
  s.object<AkuityKargoV1PromotionEventDetails>(
    {
      freightAlias: s.optional(s.string()),
      freightCreationTime: s.optional(s.string()),
      freightName: s.optional(s.string()),
      initiatedBy: s.optional(s.lazy(() => akuityKargoV1OperationInitiatorSchema)),
      miscellaneous: s.optional(s.record(s.string(), s.unknown())),
      project: s.optional(s.string()),
      promotionStatus: s.optional(s.string()),
      stage: s.optional(s.string()),
      verificationEndTime: s.optional(s.string()),
      verificationStartTime: s.optional(s.string()),
      verificationStatus: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
