import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AddTeamMemberRequest = {
  organizationId?: string;
  teamName?: string;
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AddTeamMemberRequestSchema: Schema<AkuityOrganizationV1AddTeamMemberRequest> =
  s.object<AkuityOrganizationV1AddTeamMemberRequest>(
    {
      organizationId: s.optional(s.string()),
      teamName: s.optional(s.string()),
      userId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
