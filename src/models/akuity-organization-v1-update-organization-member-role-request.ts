import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateOrganizationMemberRoleRequest = {
  id?: string;
  memberId?: string;
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateOrganizationMemberRoleRequestSchema: Schema<AkuityOrganizationV1UpdateOrganizationMemberRoleRequest> =
  s.object<AkuityOrganizationV1UpdateOrganizationMemberRoleRequest>(
    {
      id: s.optional(s.string()),
      memberId: s.optional(s.string()),
      role: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
