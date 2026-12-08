import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1VerifyOrganizationDomainsRequest = {
  domains?: string[];
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1VerifyOrganizationDomainsRequestSchema: Schema<AkuityOrganizationV1VerifyOrganizationDomainsRequest> =
  s.object<AkuityOrganizationV1VerifyOrganizationDomainsRequest>(
    {
      domains: s.optional(s.array(s.string())),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
