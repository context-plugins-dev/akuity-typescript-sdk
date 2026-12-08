import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberSchema,
  type AkuityOrganizationV1WorkspaceMember,
} from "./akuity-organization-v1-workspace-member.js";

export type AkuityOrganizationV1UpdateWorkspaceMembersResponse = {
  workspaceMembers?: AkuityOrganizationV1WorkspaceMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateWorkspaceMembersResponseSchema: Schema<AkuityOrganizationV1UpdateWorkspaceMembersResponse> =
  s.object<AkuityOrganizationV1UpdateWorkspaceMembersResponse>(
    {
      workspaceMembers: s.optional(s.array(s.lazy(() => akuityOrganizationV1WorkspaceMemberSchema))),
    },
    { additionalProperties: s.json() },
  );
