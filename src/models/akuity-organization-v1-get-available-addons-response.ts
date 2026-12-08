import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1SubscriptionAddonSchema,
  type AkuityOrganizationV1SubscriptionAddon,
} from "./akuity-organization-v1-subscription-addon.js";

export type AkuityOrganizationV1GetAvailableAddonsResponse = {
  addons?: AkuityOrganizationV1SubscriptionAddon[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetAvailableAddonsResponseSchema: Schema<AkuityOrganizationV1GetAvailableAddonsResponse> =
  s.object<AkuityOrganizationV1GetAvailableAddonsResponse>(
    {
      addons: s.optional(s.array(s.lazy(() => akuityOrganizationV1SubscriptionAddonSchema))),
    },
    { additionalProperties: s.json() },
  );
