import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityKargoV1PromotionField = {
  PromotionFieldUnspecified: "PROMOTION_FIELD_UNSPECIFIED",
  PromotionFieldStages: "PROMOTION_FIELD_STAGES",
  PromotionFieldProjects: "PROMOTION_FIELD_PROJECTS",
  PromotionFieldInitiators: "PROMOTION_FIELD_INITIATORS",
  PromotionFieldPromotions: "PROMOTION_FIELD_PROMOTIONS",
  PromotionFieldInstanceNames: "PROMOTION_FIELD_INSTANCE_NAMES",
} as const;
export type AkuityKargoV1PromotionField =
  | (typeof AkuityKargoV1PromotionField)[keyof typeof AkuityKargoV1PromotionField]
  | (string & {});

export const akuityKargoV1PromotionFieldSchema: EnumSchema<AkuityKargoV1PromotionField> =
  s.enumOf<AkuityKargoV1PromotionField>(AkuityKargoV1PromotionField);
