import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1KubernetesEventsData = {
  count?: number;
  eventTimestamp?: Date;
  firstTimestamp?: Date;
  lastTimestamp?: Date;
  message?: string;
  reason?: string;
  type?: string;
  uid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KubernetesEventsDataSchema: Schema<AkuityOrganizationV1KubernetesEventsData> =
  s.object<AkuityOrganizationV1KubernetesEventsData>(
    {
      count: s.optional(s.int()),
      eventTimestamp: s.optional(s.dateTime()),
      firstTimestamp: s.optional(s.dateTime()),
      lastTimestamp: s.optional(s.dateTime()),
      message: s.optional(s.string()),
      reason: s.optional(s.string()),
      type: s.optional(s.string()),
      uid: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
