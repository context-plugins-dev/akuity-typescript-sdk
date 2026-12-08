import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ScheduledTaskOverviewSchema,
  type AkuityOrganizationV1ScheduledTaskOverview,
} from "./akuity-organization-v1-scheduled-task-overview.js";

export type AkuityOrganizationV1GetKubernetesSummaryResponse = {
  apiResourceCount?: number;
  clusterCount?: number;
  containerCount?: number;
  cveCount?: number;
  deprecatedApiCount?: number;
  imageCount?: number;
  incidentCount?: number;
  instanceCount?: number;
  nodeCount?: number;
  objectCount?: number;
  podCount?: number;
  scheduledTaskOverview?: AkuityOrganizationV1ScheduledTaskOverview;
  stuckInDeletionCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesSummaryResponseSchema: Schema<AkuityOrganizationV1GetKubernetesSummaryResponse> =
  s.object<AkuityOrganizationV1GetKubernetesSummaryResponse>(
    {
      apiResourceCount: s.optional(s.int()),
      clusterCount: s.optional(s.int()),
      containerCount: s.optional(s.int()),
      cveCount: s.optional(s.int()),
      deprecatedApiCount: s.optional(s.int()),
      imageCount: s.optional(s.int()),
      incidentCount: s.optional(s.int()),
      instanceCount: s.optional(s.int()),
      nodeCount: s.optional(s.int()),
      objectCount: s.optional(s.int()),
      podCount: s.optional(s.int()),
      scheduledTaskOverview: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskOverviewSchema)),
      stuckInDeletionCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
