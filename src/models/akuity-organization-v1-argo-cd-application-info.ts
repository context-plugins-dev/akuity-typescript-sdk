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

export type AkuityOrganizationV1ArgoCdApplicationInfo = {
  healthStatus?: AkuityOrganizationV1HealthStatus;
  link?: string;
  name?: string;
  syncStatus?: AkuityOrganizationV1SyncStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ArgoCdApplicationInfoSchema: Schema<AkuityOrganizationV1ArgoCdApplicationInfo> =
  s.object<AkuityOrganizationV1ArgoCdApplicationInfo>(
    {
      healthStatus: s.optional(s.lazy(() => akuityOrganizationV1HealthStatusSchema)),
      link: s.optional(s.string()),
      name: s.optional(s.string()),
      syncStatus: s.optional(s.lazy(() => akuityOrganizationV1SyncStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
