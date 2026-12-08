import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WebhookNotificationFilterSchema,
  type AkuityOrganizationV1WebhookNotificationFilter,
} from "./akuity-organization-v1-webhook-notification-filter.js";

export type AkuityOrganizationV1EmailConfig = {
  active?: boolean;
  emails?: string[];
  filter?: AkuityOrganizationV1WebhookNotificationFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1EmailConfigSchema: Schema<AkuityOrganizationV1EmailConfig> =
  s.object<AkuityOrganizationV1EmailConfig>(
    {
      active: s.optional(s.boolean()),
      emails: s.optional(s.array(s.string())),
      filter: s.optional(s.lazy(() => akuityOrganizationV1WebhookNotificationFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
