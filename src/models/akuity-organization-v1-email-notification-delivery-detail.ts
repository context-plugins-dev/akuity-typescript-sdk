import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EmailNotificationDeliveryMetadataSchema,
  type AkuityOrganizationV1EmailNotificationDeliveryMetadata,
} from "./akuity-organization-v1-email-notification-delivery-metadata.js";

export type AkuityOrganizationV1EmailNotificationDeliveryDetail = {
  email?: AkuityOrganizationV1EmailNotificationDeliveryMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1EmailNotificationDeliveryDetailSchema: Schema<AkuityOrganizationV1EmailNotificationDeliveryDetail> =
  s.object<AkuityOrganizationV1EmailNotificationDeliveryDetail>(
    {
      email: s.optional(s.array(s.lazy(() => akuityOrganizationV1EmailNotificationDeliveryMetadataSchema))),
    },
    { additionalProperties: s.json() },
  );
