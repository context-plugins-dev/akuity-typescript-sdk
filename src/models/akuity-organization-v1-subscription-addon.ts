import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1SubscriptionAddon = {
  description?: string;
  displayName?: string;
  includedQuantity?: number;
  maximumQuantity?: number;
  minimumQuantity?: number;
  name?: string;
  quantity?: number;
  unitPrice?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1SubscriptionAddonSchema: Schema<AkuityOrganizationV1SubscriptionAddon> =
  s.object<AkuityOrganizationV1SubscriptionAddon>(
    {
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      includedQuantity: s.optional(s.int()),
      maximumQuantity: s.optional(s.int()),
      minimumQuantity: s.optional(s.int()),
      name: s.optional(s.string()),
      quantity: s.optional(s.int()),
      unitPrice: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
