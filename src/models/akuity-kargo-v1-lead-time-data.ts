import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1LeadTimeData = {
  freightCreationTime?: string;
  leadTime?: number;
  promotionEndTime?: string;
  stageName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1LeadTimeDataSchema: Schema<AkuityKargoV1LeadTimeData> =
  s.object<AkuityKargoV1LeadTimeData>(
    {
      freightCreationTime: s.optional(s.string()),
      leadTime: s.optional(s.float64()),
      promotionEndTime: s.optional(s.string()),
      stageName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
