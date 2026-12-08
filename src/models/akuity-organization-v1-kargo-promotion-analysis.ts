import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1KargoPromotionAnalysis = {
  freight?: string;
  project?: string;
  reAnalyze?: boolean;
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KargoPromotionAnalysisSchema: Schema<AkuityOrganizationV1KargoPromotionAnalysis> =
  s.object<AkuityOrganizationV1KargoPromotionAnalysis>(
    {
      freight: s.optional(s.string()),
      project: s.optional(s.string()),
      reAnalyze: s.optional(s.boolean()),
      stage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
