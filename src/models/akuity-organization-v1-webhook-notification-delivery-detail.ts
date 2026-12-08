import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WebhookNotificationDeliveryMetadataSchema,
  type AkuityOrganizationV1WebhookNotificationDeliveryMetadata,
} from "./akuity-organization-v1-webhook-notification-delivery-metadata.js";

export type AkuityOrganizationV1WebhookNotificationDeliveryDetail = {
  webhook?: AkuityOrganizationV1WebhookNotificationDeliveryMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WebhookNotificationDeliveryDetailSchema: Schema<AkuityOrganizationV1WebhookNotificationDeliveryDetail> =
  s.object<AkuityOrganizationV1WebhookNotificationDeliveryDetail>(
    {
      webhook: s.optional(
        s.array(s.lazy(() => akuityOrganizationV1WebhookNotificationDeliveryMetadataSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
