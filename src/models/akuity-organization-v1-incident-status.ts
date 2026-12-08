import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1IncidentStatus = {
  IncidentStatusUnspecified: "INCIDENT_STATUS_UNSPECIFIED",
  IncidentStatusResolved: "INCIDENT_STATUS_RESOLVED",
  IncidentStatusUnresolved: "INCIDENT_STATUS_UNRESOLVED",
} as const;
export type AkuityOrganizationV1IncidentStatus =
  | (typeof AkuityOrganizationV1IncidentStatus)[keyof typeof AkuityOrganizationV1IncidentStatus]
  | (string & {});

export const akuityOrganizationV1IncidentStatusSchema: EnumSchema<AkuityOrganizationV1IncidentStatus> =
  s.enumOf<AkuityOrganizationV1IncidentStatus>(AkuityOrganizationV1IncidentStatus);
