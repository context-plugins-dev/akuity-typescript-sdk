import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1HealthStatus = {
  HealthStatusUnspecified: "HEALTH_STATUS_UNSPECIFIED",
  HealthStatusHealthy: "HEALTH_STATUS_HEALTHY",
  HealthStatusDegraded: "HEALTH_STATUS_DEGRADED",
  HealthStatusMissing: "HEALTH_STATUS_MISSING",
  HealthStatusUnknown: "HEALTH_STATUS_UNKNOWN",
  HealthStatusProgressing: "HEALTH_STATUS_PROGRESSING",
  HealthStatusSuspended: "HEALTH_STATUS_SUSPENDED",
} as const;
export type AkuityOrganizationV1HealthStatus =
  | (typeof AkuityOrganizationV1HealthStatus)[keyof typeof AkuityOrganizationV1HealthStatus]
  | (string & {});

export const akuityOrganizationV1HealthStatusSchema: EnumSchema<AkuityOrganizationV1HealthStatus> =
  s.enumOf<AkuityOrganizationV1HealthStatus>(AkuityOrganizationV1HealthStatus);
