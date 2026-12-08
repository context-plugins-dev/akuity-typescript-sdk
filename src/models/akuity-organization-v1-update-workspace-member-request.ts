import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberRoleSchema,
  type AkuityOrganizationV1WorkspaceMemberRole,
} from "./akuity-organization-v1-workspace-member-role.js";

export type AkuityOrganizationV1UpdateWorkspaceMemberRequest = {
  id?: string;
  organizationId?: string;
  role?: AkuityOrganizationV1WorkspaceMemberRole;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateWorkspaceMemberRequestSchema: Schema<AkuityOrganizationV1UpdateWorkspaceMemberRequest> =
  s.object<AkuityOrganizationV1UpdateWorkspaceMemberRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      role: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceMemberRoleSchema)),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
