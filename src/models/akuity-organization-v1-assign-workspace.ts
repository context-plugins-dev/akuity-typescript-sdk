import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberRoleSchema,
  type AkuityOrganizationV1WorkspaceMemberRole,
} from "./akuity-organization-v1-workspace-member-role.js";

export type AkuityOrganizationV1AssignWorkspace = {
  name?: string;
  role?: AkuityOrganizationV1WorkspaceMemberRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AssignWorkspaceSchema: Schema<AkuityOrganizationV1AssignWorkspace> =
  s.object<AkuityOrganizationV1AssignWorkspace>(
    {
      name: s.optional(s.string()),
      role: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceMemberRoleSchema)),
    },
    { additionalProperties: s.json() },
  );
