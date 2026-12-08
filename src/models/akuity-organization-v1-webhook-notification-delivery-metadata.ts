import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1WebhookNotificationDeliveryMetadata = {
  endTime?: Date;
  error?: string;
  request?: string;
  requestHeaders?: Record<string, string>;
  response?: string;
  responseHeaders?: Record<string, string>;
  startTime?: Date;
  statusCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WebhookNotificationDeliveryMetadataSchema: Schema<AkuityOrganizationV1WebhookNotificationDeliveryMetadata> =
  s.object<AkuityOrganizationV1WebhookNotificationDeliveryMetadata>(
    {
      endTime: s.optional(s.dateTime()),
      error: s.optional(s.string()),
      request: s.optional(s.string()),
      requestHeaders: s.optional(s.record(s.string(), s.string())),
      response: s.optional(s.string()),
      responseHeaders: s.optional(s.record(s.string(), s.string())),
      startTime: s.optional(s.dateTime()),
      statusCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
