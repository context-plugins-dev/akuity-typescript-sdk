import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WebhookNotificationFilterSchema,
  type AkuityOrganizationV1WebhookNotificationFilter,
} from "./akuity-organization-v1-webhook-notification-filter.js";

export type AkuityOrganizationV1WebhookNotificationUpdatePayload = {
  active?: boolean;
  events?: string[];
  filter?: AkuityOrganizationV1WebhookNotificationFilter;
  secret?: string;
  url?: string;
  usePreviousSecret?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WebhookNotificationUpdatePayloadSchema: Schema<AkuityOrganizationV1WebhookNotificationUpdatePayload> =
  s.object<AkuityOrganizationV1WebhookNotificationUpdatePayload>(
    {
      active: s.optional(s.boolean()),
      events: s.optional(s.array(s.string())),
      filter: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationFilterSchema)),
      secret: s.optional(s.string()),
      url: s.optional(s.string()),
      usePreviousSecret: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
