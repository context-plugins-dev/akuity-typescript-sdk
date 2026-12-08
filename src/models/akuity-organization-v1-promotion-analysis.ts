import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1FreightStageStatusSchema,
  type AkuityOrganizationV1FreightStageStatus,
} from "./akuity-organization-v1-freight-stage-status.js";

export type AkuityOrganizationV1PromotionAnalysis = {
  commitDiffUrl?: string;
  currentFreight?: string;
  decision?: string;
  finishTime?: Date;
  freight?: string;
  freightStageStatuses?: AkuityOrganizationV1FreightStageStatus[];
  instanceId?: string;
  project?: string;
  riskLevel?: string;
  stage?: string;
  summary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1PromotionAnalysisSchema: Schema<AkuityOrganizationV1PromotionAnalysis> =
  s.object<AkuityOrganizationV1PromotionAnalysis>(
    {
      commitDiffUrl: s.optional(s.string()),
      currentFreight: s.optional(s.string()),
      decision: s.optional(s.string()),
      finishTime: s.optional(s.dateTime()),
      freight: s.optional(s.string()),
      freightStageStatuses: s.optional(s.array(s.lazy(() => akuityOrganizationV1FreightStageStatusSchema))),
      instanceId: s.optional(s.string()),
      project: s.optional(s.string()),
      riskLevel: s.optional(s.string()),
      stage: s.optional(s.string()),
      summary: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
