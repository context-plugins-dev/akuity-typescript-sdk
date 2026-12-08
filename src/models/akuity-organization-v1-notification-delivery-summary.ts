import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EmailNotificationDeliveryMetadataSummarySchema,
  type AkuityOrganizationV1EmailNotificationDeliveryMetadataSummary,
} from "./akuity-organization-v1-email-notification-delivery-metadata-summary.js";
import {
  akuityOrganizationV1NotificationDeliveryStatusSchema,
  type AkuityOrganizationV1NotificationDeliveryStatus,
} from "./akuity-organization-v1-notification-delivery-status.js";
import {
  akuityOrganizationV1WebhookNotificationDeliveryMetadataSummarySchema,
  type AkuityOrganizationV1WebhookNotificationDeliveryMetadataSummary,
} from "./akuity-organization-v1-webhook-notification-delivery-metadata-summary.js";

export type AkuityOrganizationV1NotificationDeliverySummary = {
  deliveryStatus?: AkuityOrganizationV1NotificationDeliveryStatus;
  email?: AkuityOrganizationV1EmailNotificationDeliveryMetadataSummary;
  eventId?: string;
  eventType?: string;
  id?: string;
  initialDeliveryTime?: Date;
  redelivered?: boolean;
  retryCount?: string;
  webhook?: AkuityOrganizationV1WebhookNotificationDeliveryMetadataSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1NotificationDeliverySummarySchema: Schema<AkuityOrganizationV1NotificationDeliverySummary> =
  s.object<AkuityOrganizationV1NotificationDeliverySummary>(
    {
      deliveryStatus: s.optional(s.lazy(() => akuityOrganizationV1NotificationDeliveryStatusSchema)),
      email: s.optional(s.lazy(() => akuityOrganizationV1EmailNotificationDeliveryMetadataSummarySchema)),
      eventId: s.optional(s.string()),
      eventType: s.optional(s.string()),
      id: s.optional(s.string()),
      initialDeliveryTime: s.optional(s.dateTime()),
      redelivered: s.optional(s.boolean()),
      retryCount: s.optional(s.string()),
      webhook: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationDeliveryMetadataSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
