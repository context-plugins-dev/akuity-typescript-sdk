import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1NotificationDeliveryDetailSchema,
  type AkuityOrganizationV1NotificationDeliveryDetail,
} from "./akuity-organization-v1-notification-delivery-detail.js";

export type AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse = {
  detail?: AkuityOrganizationV1NotificationDeliveryDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetNotificationDeliveryHistoryDetailResponseSchema: Schema<AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse> =
  s.object<AkuityOrganizationV1GetNotificationDeliveryHistoryDetailResponse>(
    {
      detail: s.optional(s.lazy(() => akuityOrganizationV1NotificationDeliveryDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
