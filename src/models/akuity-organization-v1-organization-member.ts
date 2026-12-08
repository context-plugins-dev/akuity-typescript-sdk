import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1OrganizationMember = {
  email?: string;
  id?: string;
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OrganizationMemberSchema: Schema<AkuityOrganizationV1OrganizationMember> =
  s.object<AkuityOrganizationV1OrganizationMember>(
    {
      email: s.optional(s.string()),
      id: s.optional(s.string()),
      role: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
