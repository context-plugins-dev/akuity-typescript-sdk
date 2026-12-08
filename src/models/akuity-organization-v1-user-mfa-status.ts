import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UserMfaStatus = {
  email?: string;
  enabled?: boolean;
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UserMfaStatusSchema: Schema<AkuityOrganizationV1UserMfaStatus> =
  s.object<AkuityOrganizationV1UserMfaStatus>(
    {
      email: s.optional(s.string()),
      enabled: s.optional(s.boolean()),
      role: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
