import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1BillingDetailsSchema,
  type AkuityOrganizationV1BillingDetails,
} from "./akuity-organization-v1-billing-details.js";

export type AkuityOrganizationV1GetCustomerDetailsResponse = {
  billingDetails?: AkuityOrganizationV1BillingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetCustomerDetailsResponseSchema: Schema<AkuityOrganizationV1GetCustomerDetailsResponse> =
  s.object<AkuityOrganizationV1GetCustomerDetailsResponse>(
    {
      billingDetails: s.optional(s.lazy(() => akuityOrganizationV1BillingDetailsSchema)),
    },
    { additionalProperties: s.json() },
  );
