import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1DomainVerification = {
  domain?: string;
  verified?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1DomainVerificationSchema: Schema<AkuityOrganizationV1DomainVerification> =
  s.object<AkuityOrganizationV1DomainVerification>(
    {
      domain: s.optional(s.string()),
      verified: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
