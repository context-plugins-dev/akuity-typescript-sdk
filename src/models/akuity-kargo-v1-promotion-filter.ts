import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1PromotionFilter = {
  endTime?: string;
  initiatedBy?: string[];
  instanceId?: string[];
  instanceNames?: string[];
  projects?: string[];
  promotionName?: string[];
  stageName?: string[];
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1PromotionFilterSchema: Schema<AkuityKargoV1PromotionFilter> =
  s.object<AkuityKargoV1PromotionFilter>(
    {
      endTime: s.optional(s.string()),
      initiatedBy: s.optional(s.array(s.string())),
      instanceId: s.optional(s.array(s.string())),
      instanceNames: s.optional(s.array(s.string())),
      projects: s.optional(s.array(s.string())),
      promotionName: s.optional(s.array(s.string())),
      stageName: s.optional(s.array(s.string())),
      startTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
