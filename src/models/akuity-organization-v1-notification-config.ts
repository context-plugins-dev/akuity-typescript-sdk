import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1DeliveryMethodSchema,
  type AkuityOrganizationV1DeliveryMethod,
} from "./akuity-organization-v1-delivery-method.js";
import {
  akuityOrganizationV1EmailConfigSchema,
  type AkuityOrganizationV1EmailConfig,
} from "./akuity-organization-v1-email-config.js";
import {
  akuityOrganizationV1NotificationDeliverySummarySchema,
  type AkuityOrganizationV1NotificationDeliverySummary,
} from "./akuity-organization-v1-notification-delivery-summary.js";
import {
  akuityOrganizationV1WebhookConfigSchema,
  type AkuityOrganizationV1WebhookConfig,
} from "./akuity-organization-v1-webhook-config.js";

export type AkuityOrganizationV1NotificationConfig = {
  deliveryMethod?: AkuityOrganizationV1DeliveryMethod;
  email?: AkuityOrganizationV1EmailConfig;
  id?: string;
  lastDelivery?: AkuityOrganizationV1NotificationDeliverySummary;
  name?: string;
  webhook?: AkuityOrganizationV1WebhookConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1NotificationConfigSchema: Schema<AkuityOrganizationV1NotificationConfig> =
  s.object<AkuityOrganizationV1NotificationConfig>(
    {
      deliveryMethod: s.optional(s.lazy(() => akuityOrganizationV1DeliveryMethodSchema)),
      email: s.optional(s.lazy(() => akuityOrganizationV1EmailConfigSchema)),
      id: s.optional(s.string()),
      lastDelivery: s.optional(s.lazy(() => akuityOrganizationV1NotificationDeliverySummarySchema)),
      name: s.optional(s.string()),
      webhook: s.optional(s.lazy(() => akuityOrganizationV1WebhookConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
