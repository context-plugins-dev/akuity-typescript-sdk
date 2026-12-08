import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberSchema,
  type AkuityOrganizationV1WorkspaceMember,
} from "./akuity-organization-v1-workspace-member.js";

export type AkuityOrganizationV1ListWorkspaceMembersResponse = {
  teamMemberCount?: number;
  userMemberCount?: number;
  workspaceMembers?: AkuityOrganizationV1WorkspaceMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListWorkspaceMembersResponseSchema: Schema<AkuityOrganizationV1ListWorkspaceMembersResponse> =
  s.object<AkuityOrganizationV1ListWorkspaceMembersResponse>(
    {
      teamMemberCount: s.optional(s.int()),
      userMemberCount: s.optional(s.int()),
      workspaceMembers: s.optional(s.array(s.lazy(() => akuityOrganizationV1WorkspaceMemberSchema))),
    },
    { additionalProperties: s.json() },
  );
