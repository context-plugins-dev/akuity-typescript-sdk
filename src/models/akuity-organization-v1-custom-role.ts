import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1CustomRole = {
  description?: string;
  id?: string;
  name?: string;
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CustomRoleSchema: Schema<AkuityOrganizationV1CustomRole> =
  s.object<AkuityOrganizationV1CustomRole>(
    {
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
