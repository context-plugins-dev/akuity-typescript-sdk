import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1HealthStatusSchema,
  type AkuityOrganizationV1HealthStatus,
} from "./akuity-organization-v1-health-status.js";
import {
  akuityOrganizationV1SyncStatusSchema,
  type AkuityOrganizationV1SyncStatus,
} from "./akuity-organization-v1-sync-status.js";

export type AkuityOrganizationV1ArgoCdApplication = {
  clusterName?: string;
  groups?: string[];
  healthStatus?: AkuityOrganizationV1HealthStatus;
  instanceId?: string;
  instanceName?: string;
  link?: string;
  name?: string;
  namespace?: string;
  syncStatus?: AkuityOrganizationV1SyncStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ArgoCdApplicationSchema: Schema<AkuityOrganizationV1ArgoCdApplication> =
  s.object<AkuityOrganizationV1ArgoCdApplication>(
    {
      clusterName: s.optional(s.string()),
      groups: s.optional(s.array(s.string())),
      healthStatus: s.optional(s.lazy(() => akuityOrganizationV1HealthStatusSchema)),
      instanceId: s.optional(s.string()),
      instanceName: s.optional(s.string()),
      link: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      syncStatus: s.optional(s.lazy(() => akuityOrganizationV1SyncStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
