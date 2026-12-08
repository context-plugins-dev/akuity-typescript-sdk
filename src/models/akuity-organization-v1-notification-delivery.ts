import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EmailNotificationDeliveryMetadataSchema,
  type AkuityOrganizationV1EmailNotificationDeliveryMetadata,
} from "./akuity-organization-v1-email-notification-delivery-metadata.js";
import {
  akuityOrganizationV1NotificationDeliveryStatusSchema,
  type AkuityOrganizationV1NotificationDeliveryStatus,
} from "./akuity-organization-v1-notification-delivery-status.js";
import {
  akuityOrganizationV1WebhookNotificationDeliveryMetadataSchema,
  type AkuityOrganizationV1WebhookNotificationDeliveryMetadata,
} from "./akuity-organization-v1-webhook-notification-delivery-metadata.js";

export type AkuityOrganizationV1NotificationDelivery = {
  deliveryStatus?: AkuityOrganizationV1NotificationDeliveryStatus;
  email?: AkuityOrganizationV1EmailNotificationDeliveryMetadata;
  eventId?: string;
  eventType?: string;
  id?: string;
  initialDeliveryTime?: Date;
  redelivered?: boolean;
  retryCount?: string;
  webhook?: AkuityOrganizationV1WebhookNotificationDeliveryMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1NotificationDeliverySchema: Schema<AkuityOrganizationV1NotificationDelivery> =
  s.object<AkuityOrganizationV1NotificationDelivery>(
    {
      deliveryStatus: s.optional(s.lazy(() => akuityOrganizationV1NotificationDeliveryStatusSchema)),
      email: s.optional(s.lazy(() => akuityOrganizationV1EmailNotificationDeliveryMetadataSchema)),
      eventId: s.optional(s.string()),
      eventType: s.optional(s.string()),
      id: s.optional(s.string()),
      initialDeliveryTime: s.optional(s.dateTime()),
      redelivered: s.optional(s.boolean()),
      retryCount: s.optional(s.string()),
      webhook: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationDeliveryMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
