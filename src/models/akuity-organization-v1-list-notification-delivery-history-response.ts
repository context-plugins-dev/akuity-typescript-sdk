import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1NotificationDeliverySchema,
  type AkuityOrganizationV1NotificationDelivery,
} from "./akuity-organization-v1-notification-delivery.js";

export type AkuityOrganizationV1ListNotificationDeliveryHistoryResponse = {
  history?: AkuityOrganizationV1NotificationDelivery[];
  totalHistoryCount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListNotificationDeliveryHistoryResponseSchema: Schema<AkuityOrganizationV1ListNotificationDeliveryHistoryResponse> =
  s.object<AkuityOrganizationV1ListNotificationDeliveryHistoryResponse>(
    {
      history: s.optional(s.array(s.lazy(() => akuityOrganizationV1NotificationDeliverySchema))),
      totalHistoryCount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
