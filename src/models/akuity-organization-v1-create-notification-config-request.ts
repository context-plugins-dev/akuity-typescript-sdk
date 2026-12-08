import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1EmailNotificationCreatePayloadSchema,
  type AkuityOrganizationV1EmailNotificationCreatePayload,
} from "./akuity-organization-v1-email-notification-create-payload.js";
import {
  akuityOrganizationV1WebhookNotificationCreatePayloadSchema,
  type AkuityOrganizationV1WebhookNotificationCreatePayload,
} from "./akuity-organization-v1-webhook-notification-create-payload.js";

export type AkuityOrganizationV1CreateNotificationConfigRequest = {
  email?: AkuityOrganizationV1EmailNotificationCreatePayload;
  name?: string;
  organizationId?: string;
  webhook?: AkuityOrganizationV1WebhookNotificationCreatePayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateNotificationConfigRequestSchema: Schema<AkuityOrganizationV1CreateNotificationConfigRequest> =
  s.object<AkuityOrganizationV1CreateNotificationConfigRequest>(
    {
      email: s.optional(s.lazy(() => akuityOrganizationV1EmailNotificationCreatePayloadSchema)),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      webhook: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationCreatePayloadSchema)),
    },
    { additionalProperties: s.json() },
  );
