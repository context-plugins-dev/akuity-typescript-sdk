import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1BillingDetailsSchema,
  type AkuityOrganizationV1BillingDetails,
} from "./akuity-organization-v1-billing-details.js";

export type AkuityOrganizationV1UpdateBillingDetailsRequest = {
  billingDetails?: AkuityOrganizationV1BillingDetails;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateBillingDetailsRequestSchema: Schema<AkuityOrganizationV1UpdateBillingDetailsRequest> =
  s.object<AkuityOrganizationV1UpdateBillingDetailsRequest>(
    {
      billingDetails: s.optional(s.lazy(() => akuityOrganizationV1BillingDetailsSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
