import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1RecoveryTimeData = {
  phase?: string;
  phaseChangeTime?: string;
  stageName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1RecoveryTimeDataSchema: Schema<AkuityKargoV1RecoveryTimeData> =
  s.object<AkuityKargoV1RecoveryTimeData>(
    {
      phase: s.optional(s.string()),
      phaseChangeTime: s.optional(s.string()),
      stageName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
