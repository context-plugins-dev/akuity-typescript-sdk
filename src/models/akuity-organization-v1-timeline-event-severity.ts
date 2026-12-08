import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1TimelineEventSeverity = {
  TimelineEventSeverityUnspecified: "TIMELINE_EVENT_SEVERITY_UNSPECIFIED",
  TimelineEventSeverityInfo: "TIMELINE_EVENT_SEVERITY_INFO",
  TimelineEventSeverityWarning: "TIMELINE_EVENT_SEVERITY_WARNING",
  TimelineEventSeverityCritical: "TIMELINE_EVENT_SEVERITY_CRITICAL",
} as const;
export type AkuityOrganizationV1TimelineEventSeverity =
  | (typeof AkuityOrganizationV1TimelineEventSeverity)[keyof typeof AkuityOrganizationV1TimelineEventSeverity]
  | (string & {});

export const akuityOrganizationV1TimelineEventSeveritySchema: EnumSchema<AkuityOrganizationV1TimelineEventSeverity> =
  s.enumOf<AkuityOrganizationV1TimelineEventSeverity>(AkuityOrganizationV1TimelineEventSeverity);
