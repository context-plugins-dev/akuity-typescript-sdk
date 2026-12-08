import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1RequestMfaResetRequest = {
  email?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1RequestMfaResetRequestSchema: Schema<AkuityOrganizationV1RequestMfaResetRequest> =
  s.object<AkuityOrganizationV1RequestMfaResetRequest>(
    {
      email: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
