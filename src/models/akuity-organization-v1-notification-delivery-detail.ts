import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EmailNotificationDeliveryDetailSchema,
  type AkuityOrganizationV1EmailNotificationDeliveryDetail,
} from "./akuity-organization-v1-email-notification-delivery-detail.js";
import {
  akuityOrganizationV1NotificationDeliveryStatusSchema,
  type AkuityOrganizationV1NotificationDeliveryStatus,
} from "./akuity-organization-v1-notification-delivery-status.js";
import {
  akuityOrganizationV1WebhookNotificationDeliveryDetailSchema,
  type AkuityOrganizationV1WebhookNotificationDeliveryDetail,
} from "./akuity-organization-v1-webhook-notification-delivery-detail.js";

export type AkuityOrganizationV1NotificationDeliveryDetail = {
  deliveryStatus?: AkuityOrganizationV1NotificationDeliveryStatus;
  email?: AkuityOrganizationV1EmailNotificationDeliveryDetail;
  eventId?: string;
  eventType?: string;
  id?: string;
  initialDeliveryTime?: Date;
  redelivered?: boolean;
  retryCount?: string;
  webhook?: AkuityOrganizationV1WebhookNotificationDeliveryDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1NotificationDeliveryDetailSchema: Schema<AkuityOrganizationV1NotificationDeliveryDetail> =
  s.object<AkuityOrganizationV1NotificationDeliveryDetail>(
    {
      deliveryStatus: s.optional(s.lazy(() => akuityOrganizationV1NotificationDeliveryStatusSchema)),
      email: s.optional(s.lazy(() => akuityOrganizationV1EmailNotificationDeliveryDetailSchema)),
      eventId: s.optional(s.string()),
      eventType: s.optional(s.string()),
      id: s.optional(s.string()),
      initialDeliveryTime: s.optional(s.dateTime()),
      redelivered: s.optional(s.boolean()),
      retryCount: s.optional(s.string()),
      webhook: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationDeliveryDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
