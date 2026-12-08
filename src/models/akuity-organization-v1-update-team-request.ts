import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateTeamRequest = {
  customRoles?: string[];
  description?: string;
  name?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateTeamRequestSchema: Schema<AkuityOrganizationV1UpdateTeamRequest> =
  s.object<AkuityOrganizationV1UpdateTeamRequest>(
    {
      customRoles: s.optional(s.array(s.string())),
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
