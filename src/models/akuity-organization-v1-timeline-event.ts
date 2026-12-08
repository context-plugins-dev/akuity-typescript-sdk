import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1TimelineEventSeveritySchema,
  type AkuityOrganizationV1TimelineEventSeverity,
} from "./akuity-organization-v1-timeline-event-severity.js";
import {
  akuityOrganizationV1TimelineEventTypeSchema,
  type AkuityOrganizationV1TimelineEventType,
} from "./akuity-organization-v1-timeline-event-type.js";

export type AkuityOrganizationV1TimelineEvent = {
  argocdApplicationLink?: string;
  clusterId?: string;
  count?: number;
  eventType?: AkuityOrganizationV1TimelineEventType;
  id?: string;
  instanceId?: string;
  lastTimestamp?: Date;
  message?: string;
  newValue?: string;
  oldValue?: string;
  reason?: string;
  severity?: AkuityOrganizationV1TimelineEventSeverity;
  timelineResourceId?: string;
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1TimelineEventSchema: Schema<AkuityOrganizationV1TimelineEvent> =
  s.object<AkuityOrganizationV1TimelineEvent>(
    {
      argocdApplicationLink: s.optional(s.string()),
      clusterId: s.optional(s.string()),
      count: s.optional(s.int()),
      eventType: s.optional(s.lazy(() => akuityOrganizationV1TimelineEventTypeSchema)),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      lastTimestamp: s.optional(s.dateTime()),
      message: s.optional(s.string()),
      newValue: s.optional(s.string()),
      oldValue: s.optional(s.string()),
      reason: s.optional(s.string()),
      severity: s.optional(s.lazy(() => akuityOrganizationV1TimelineEventSeveritySchema)),
      timelineResourceId: s.optional(s.string()),
      timestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
