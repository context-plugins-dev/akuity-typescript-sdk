import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityTypesFeaturesV1OrganizationUsage = {
  currentAiCostPerMonth?: number;
  currentAiTokensPerMonth?: string;
  currentApplications?: string;
  currentClusters?: string;
  currentInstances?: string;
  currentKargoAgents?: string;
  currentKargoInstances?: string;
  currentKargoProjects?: string;
  currentKargoStages?: string;
  currentOrgMembers?: string;
  currentWorkspaces?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesFeaturesV1OrganizationUsageSchema: Schema<AkuityTypesFeaturesV1OrganizationUsage> =
  s.object<AkuityTypesFeaturesV1OrganizationUsage>(
    {
      currentAiCostPerMonth: s.optional(s.float64()),
      currentAiTokensPerMonth: s.optional(s.string()),
      currentApplications: s.optional(s.string()),
      currentClusters: s.optional(s.string()),
      currentInstances: s.optional(s.string()),
      currentKargoAgents: s.optional(s.string()),
      currentKargoInstances: s.optional(s.string()),
      currentKargoProjects: s.optional(s.string()),
      currentKargoStages: s.optional(s.string()),
      currentOrgMembers: s.optional(s.string()),
      currentWorkspaces: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
