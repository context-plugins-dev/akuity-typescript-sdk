import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityKargoV1PromotionGroupField = {
  PromotionGroupFieldUnspecified: "PROMOTION_GROUP_FIELD_UNSPECIFIED",
  PromotionGroupFieldStages: "PROMOTION_GROUP_FIELD_STAGES",
  PromotionGroupFieldProjects: "PROMOTION_GROUP_FIELD_PROJECTS",
  PromotionGroupFieldInitiators: "PROMOTION_GROUP_FIELD_INITIATORS",
  PromotionGroupFieldInstanceNames: "PROMOTION_GROUP_FIELD_INSTANCE_NAMES",
  PromotionGroupFieldStatus: "PROMOTION_GROUP_FIELD_STATUS",
} as const;
export type AkuityKargoV1PromotionGroupField =
  | (typeof AkuityKargoV1PromotionGroupField)[keyof typeof AkuityKargoV1PromotionGroupField]
  | (string & {});

export const akuityKargoV1PromotionGroupFieldSchema: EnumSchema<AkuityKargoV1PromotionGroupField> =
  s.enumOf<AkuityKargoV1PromotionGroupField>(AkuityKargoV1PromotionGroupField);
