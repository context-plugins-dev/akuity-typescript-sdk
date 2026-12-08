import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1WebhookNotificationDeliveryMetadataSummary = {
  endTime?: Date;
  error?: string;
  startTime?: Date;
  statusCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WebhookNotificationDeliveryMetadataSummarySchema: Schema<AkuityOrganizationV1WebhookNotificationDeliveryMetadataSummary> =
  s.object<AkuityOrganizationV1WebhookNotificationDeliveryMetadataSummary>(
    {
      endTime: s.optional(s.dateTime()),
      error: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      statusCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
