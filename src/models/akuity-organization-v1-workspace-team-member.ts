import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1WorkspaceTeamMember = {
  createTime?: Date;
  description?: string;
  id?: string;
  memberCount?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WorkspaceTeamMemberSchema: Schema<AkuityOrganizationV1WorkspaceTeamMember> =
  s.object<AkuityOrganizationV1WorkspaceTeamMember>(
    {
      createTime: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      memberCount: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
