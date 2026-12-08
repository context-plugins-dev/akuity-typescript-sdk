import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1BillingCheckoutResponse = {
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1BillingCheckoutResponseSchema: Schema<AkuityOrganizationV1BillingCheckoutResponse> =
  s.object<AkuityOrganizationV1BillingCheckoutResponse>(
    {
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
