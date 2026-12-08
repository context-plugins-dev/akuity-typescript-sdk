import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1NotificationConfigSchema,
  type AkuityOrganizationV1NotificationConfig,
} from "./akuity-organization-v1-notification-config.js";

export type AkuityOrganizationV1GetNotificationConfigResponse = {
  notificationConfig?: AkuityOrganizationV1NotificationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetNotificationConfigResponseSchema: Schema<AkuityOrganizationV1GetNotificationConfigResponse> =
  s.object<AkuityOrganizationV1GetNotificationConfigResponse>(
    {
      notificationConfig: s.optional(s.lazy(() => akuityOrganizationV1NotificationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
