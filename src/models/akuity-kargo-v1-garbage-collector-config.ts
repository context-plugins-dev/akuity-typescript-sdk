import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1GarbageCollectorConfig = {
  maxRetainedFreight?: number;
  maxRetainedPromotions?: number;
  minFreightDeletionAge?: number;
  minPromotionDeletionAge?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GarbageCollectorConfigSchema: Schema<AkuityKargoV1GarbageCollectorConfig> =
  s.object<AkuityKargoV1GarbageCollectorConfig>(
    {
      maxRetainedFreight: s.optional(s.int()),
      maxRetainedPromotions: s.optional(s.int()),
      minFreightDeletionAge: s.optional(s.int()),
      minPromotionDeletionAge: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
