import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1TimelineEventType = {
  TimelineEventTypeUnspecified: "TIMELINE_EVENT_TYPE_UNSPECIFIED",
  TimelineEventTypeAuditLog: "TIMELINE_EVENT_TYPE_AUDIT_LOG",
  TimelineEventTypeSyncOperation: "TIMELINE_EVENT_TYPE_SYNC_OPERATION",
  TimelineEventTypeHealthChanged: "TIMELINE_EVENT_TYPE_HEALTH_CHANGED",
  TimelineEventTypeSpecChanged: "TIMELINE_EVENT_TYPE_SPEC_CHANGED",
  TimelineEventTypeNode: "TIMELINE_EVENT_TYPE_NODE",
  TimelineEventTypeKargoPromotion: "TIMELINE_EVENT_TYPE_KARGO_PROMOTION",
} as const;
export type AkuityOrganizationV1TimelineEventType =
  | (typeof AkuityOrganizationV1TimelineEventType)[keyof typeof AkuityOrganizationV1TimelineEventType]
  | (string & {});

export const akuityOrganizationV1TimelineEventTypeSchema: EnumSchema<AkuityOrganizationV1TimelineEventType> =
  s.enumOf<AkuityOrganizationV1TimelineEventType>(AkuityOrganizationV1TimelineEventType);
