import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1DeliveryMethod = {
  DeliveryMethodUnspecified: "DELIVERY_METHOD_UNSPECIFIED",
  DeliveryMethodWebhook: "DELIVERY_METHOD_WEBHOOK",
  DeliveryMethodEmail: "DELIVERY_METHOD_EMAIL",
} as const;
export type AkuityOrganizationV1DeliveryMethod =
  | (typeof AkuityOrganizationV1DeliveryMethod)[keyof typeof AkuityOrganizationV1DeliveryMethod]
  | (string & {});

export const akuityOrganizationV1DeliveryMethodSchema: EnumSchema<AkuityOrganizationV1DeliveryMethod> =
  s.enumOf<AkuityOrganizationV1DeliveryMethod>(AkuityOrganizationV1DeliveryMethod);
