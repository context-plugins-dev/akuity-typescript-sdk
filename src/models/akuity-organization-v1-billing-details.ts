import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1BillingMetadataSchema,
  type AkuityOrganizationV1BillingMetadata,
} from "./akuity-organization-v1-billing-metadata.js";
import {
  akuityOrganizationV1SubscriptionAddonSchema,
  type AkuityOrganizationV1SubscriptionAddon,
} from "./akuity-organization-v1-subscription-addon.js";

export type AkuityOrganizationV1BillingDetails = {
  addons?: AkuityOrganizationV1SubscriptionAddon[];
  billingAuthority?: string;
  customerId?: string;
  email?: string;
  hasActiveSubscription?: boolean;
  lastFourCardDigits?: string;
  manual?: boolean;
  metadata?: AkuityOrganizationV1BillingMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1BillingDetailsSchema: Schema<AkuityOrganizationV1BillingDetails> =
  s.object<AkuityOrganizationV1BillingDetails>(
    {
      addons: s.optional(s.array(s.lazy(() => akuityOrganizationV1SubscriptionAddonSchema))),
      billingAuthority: s.optional(s.string()),
      customerId: s.optional(s.string()),
      email: s.optional(s.string()),
      hasActiveSubscription: s.optional(s.boolean()),
      lastFourCardDigits: s.optional(s.string()),
      manual: s.optional(s.boolean()),
      metadata: s.optional(s.lazy(() => akuityOrganizationV1BillingMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
