import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1LeadTimeDataSchema,
  type AkuityKargoV1LeadTimeData,
} from "./akuity-kargo-v1-lead-time-data.js";
import {
  akuityKargoV1RecoveryTimeDataSchema,
  type AkuityKargoV1RecoveryTimeData,
} from "./akuity-kargo-v1-recovery-time-data.js";

export type AkuityKargoV1GetStageSpecificStatsResponse = {
  leadTimeData?: AkuityKargoV1LeadTimeData[];
  recoveryTimeData?: AkuityKargoV1RecoveryTimeData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetStageSpecificStatsResponseSchema: Schema<AkuityKargoV1GetStageSpecificStatsResponse> =
  s.object<AkuityKargoV1GetStageSpecificStatsResponse>(
    {
      leadTimeData: s.optional(s.array(s.lazy(() => akuityKargoV1LeadTimeDataSchema))),
      recoveryTimeData: s.optional(s.array(s.lazy(() => akuityKargoV1RecoveryTimeDataSchema))),
    },
    { additionalProperties: s.json() },
  );
