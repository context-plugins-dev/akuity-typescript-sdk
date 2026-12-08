import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1SubscriptionAddonSchema,
  type AkuityOrganizationV1SubscriptionAddon,
} from "./akuity-organization-v1-subscription-addon.js";

export type AkuityOrganizationV1UpdateSubscriptionRequest = {
  addons?: AkuityOrganizationV1SubscriptionAddon[];
  id?: string;
  plan?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateSubscriptionRequestSchema: Schema<AkuityOrganizationV1UpdateSubscriptionRequest> =
  s.object<AkuityOrganizationV1UpdateSubscriptionRequest>(
    {
      addons: s.optional(s.array(s.lazy(() => akuityOrganizationV1SubscriptionAddonSchema))),
      id: s.optional(s.string()),
      plan: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
