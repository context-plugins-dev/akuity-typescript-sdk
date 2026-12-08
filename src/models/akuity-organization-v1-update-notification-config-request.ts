import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EmailNotificationUpdatePayloadSchema,
  type AkuityOrganizationV1EmailNotificationUpdatePayload,
} from "./akuity-organization-v1-email-notification-update-payload.js";
import {
  akuityOrganizationV1WebhookNotificationUpdatePayloadSchema,
  type AkuityOrganizationV1WebhookNotificationUpdatePayload,
} from "./akuity-organization-v1-webhook-notification-update-payload.js";

export type AkuityOrganizationV1UpdateNotificationConfigRequest = {
  email?: AkuityOrganizationV1EmailNotificationUpdatePayload;
  id?: string;
  name?: string;
  organizationId?: string;
  webhook?: AkuityOrganizationV1WebhookNotificationUpdatePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateNotificationConfigRequestSchema: Schema<AkuityOrganizationV1UpdateNotificationConfigRequest> =
  s.object<AkuityOrganizationV1UpdateNotificationConfigRequest>(
    {
      email: s.optional(s.lazy(() => akuityOrganizationV1EmailNotificationUpdatePayloadSchema)),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      webhook: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationUpdatePayloadSchema)),
    },
    { additionalProperties: s.json() },
  );
