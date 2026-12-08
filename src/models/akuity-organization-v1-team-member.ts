import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1TeamMember = {
  email?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1TeamMemberSchema: Schema<AkuityOrganizationV1TeamMember> =
  s.object<AkuityOrganizationV1TeamMember>(
    {
      email: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
