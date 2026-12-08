import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1TimelineEventSchema,
  type AkuityOrganizationV1TimelineEvent,
} from "./akuity-organization-v1-timeline-event.js";

export type AkuityOrganizationV1ListKubernetesTimelineEventsResponse = {
  events?: AkuityOrganizationV1TimelineEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesTimelineEventsResponseSchema: Schema<AkuityOrganizationV1ListKubernetesTimelineEventsResponse> =
  s.object<AkuityOrganizationV1ListKubernetesTimelineEventsResponse>(
    {
      events: s.optional(s.array(s.lazy(() => akuityOrganizationV1TimelineEventSchema))),
    },
    { additionalProperties: s.json() },
  );
