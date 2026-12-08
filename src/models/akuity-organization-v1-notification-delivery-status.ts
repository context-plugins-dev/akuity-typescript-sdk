import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1NotificationDeliveryStatus = {
  NotificationDeliveryStatusUnspecified: "NOTIFICATION_DELIVERY_STATUS_UNSPECIFIED",
  NotificationDeliveryStatusSuccess: "NOTIFICATION_DELIVERY_STATUS_SUCCESS",
  NotificationDeliveryStatusFailure: "NOTIFICATION_DELIVERY_STATUS_FAILURE",
} as const;
export type AkuityOrganizationV1NotificationDeliveryStatus =
  | (typeof AkuityOrganizationV1NotificationDeliveryStatus)[keyof typeof AkuityOrganizationV1NotificationDeliveryStatus]
  | (string & {});

export const akuityOrganizationV1NotificationDeliveryStatusSchema: EnumSchema<AkuityOrganizationV1NotificationDeliveryStatus> =
  s.enumOf<AkuityOrganizationV1NotificationDeliveryStatus>(AkuityOrganizationV1NotificationDeliveryStatus);
