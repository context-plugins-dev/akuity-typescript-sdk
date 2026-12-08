import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1DomainVerificationSchema,
  type AkuityOrganizationV1DomainVerification,
} from "./akuity-organization-v1-domain-verification.js";

export type AkuityOrganizationV1VerifyOrganizationDomainsResponse = {
  domains?: AkuityOrganizationV1DomainVerification[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1VerifyOrganizationDomainsResponseSchema: Schema<AkuityOrganizationV1VerifyOrganizationDomainsResponse> =
  s.object<AkuityOrganizationV1VerifyOrganizationDomainsResponse>(
    {
      domains: s.optional(s.array(s.lazy(() => akuityOrganizationV1DomainVerificationSchema))),
    },
    { additionalProperties: s.json() },
  );
