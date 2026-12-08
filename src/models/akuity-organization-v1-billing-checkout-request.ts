import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1SubscriptionAddonSchema,
  type AkuityOrganizationV1SubscriptionAddon,
} from "./akuity-organization-v1-subscription-addon.js";

export type AkuityOrganizationV1BillingCheckoutRequest = {
  addons?: AkuityOrganizationV1SubscriptionAddon[];
  billingEmail?: string;
  billingName?: string;
  id?: string;
  plan?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1BillingCheckoutRequestSchema: Schema<AkuityOrganizationV1BillingCheckoutRequest> =
  s.object<AkuityOrganizationV1BillingCheckoutRequest>(
    {
      addons: s.optional(s.array(s.lazy(() => akuityOrganizationV1SubscriptionAddonSchema))),
      billingEmail: s.optional(s.string()),
      billingName: s.optional(s.string()),
      id: s.optional(s.string()),
      plan: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
