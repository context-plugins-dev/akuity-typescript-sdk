import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberRoleSchema,
  type AkuityOrganizationV1WorkspaceMemberRole,
} from "./akuity-organization-v1-workspace-member-role.js";
import {
  akuityOrganizationV1WorkspaceTeamMemberSchema,
  type AkuityOrganizationV1WorkspaceTeamMember,
} from "./akuity-organization-v1-workspace-team-member.js";
import {
  akuityOrganizationV1WorkspaceUserMemberSchema,
  type AkuityOrganizationV1WorkspaceUserMember,
} from "./akuity-organization-v1-workspace-user-member.js";

export type AkuityOrganizationV1WorkspaceMember = {
  id?: string;
  role?: AkuityOrganizationV1WorkspaceMemberRole;
  team?: AkuityOrganizationV1WorkspaceTeamMember;
  user?: AkuityOrganizationV1WorkspaceUserMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WorkspaceMemberSchema: Schema<AkuityOrganizationV1WorkspaceMember> =
  s.object<AkuityOrganizationV1WorkspaceMember>(
    {
      id: s.optional(s.string()),
      role: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceMemberRoleSchema)),
      team: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceTeamMemberSchema)),
      user: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceUserMemberSchema)),
    },
    { additionalProperties: s.json() },
  );
