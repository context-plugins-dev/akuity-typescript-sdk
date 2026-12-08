import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityTypesFeaturesV1OrganizationQuota = {
  auditRecordArchiveMonths?: string;
  auditRecordMonths?: string;
  maxAiCostPerMonth?: number;
  maxAiTokensPerMonth?: string;
  maxApplications?: string;
  maxClusters?: string;
  maxInstances?: string;
  maxKargoAgents?: string;
  maxKargoInstances?: string;
  maxKargoProjects?: string;
  maxKargoStages?: string;
  maxOrgMembers?: string;
  maxWorkspaces?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesFeaturesV1OrganizationQuotaSchema: Schema<AkuityTypesFeaturesV1OrganizationQuota> =
  s.object<AkuityTypesFeaturesV1OrganizationQuota>(
    {
      auditRecordArchiveMonths: s.optional(s.string()),
      auditRecordMonths: s.optional(s.string()),
      maxAiCostPerMonth: s.optional(s.float64()),
      maxAiTokensPerMonth: s.optional(s.string()),
      maxApplications: s.optional(s.string()),
      maxClusters: s.optional(s.string()),
      maxInstances: s.optional(s.string()),
      maxKargoAgents: s.optional(s.string()),
      maxKargoInstances: s.optional(s.string()),
      maxKargoProjects: s.optional(s.string()),
      maxKargoStages: s.optional(s.string()),
      maxOrgMembers: s.optional(s.string()),
      maxWorkspaces: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
