import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1WorkspaceMemberRole = {
  WorkspaceMemberRoleUnspecified: "WORKSPACE_MEMBER_ROLE_UNSPECIFIED",
  WorkspaceMemberRoleMember: "WORKSPACE_MEMBER_ROLE_MEMBER",
  WorkspaceMemberRoleAdmin: "WORKSPACE_MEMBER_ROLE_ADMIN",
} as const;
export type AkuityOrganizationV1WorkspaceMemberRole =
  | (typeof AkuityOrganizationV1WorkspaceMemberRole)[keyof typeof AkuityOrganizationV1WorkspaceMemberRole]
  | (string & {});

export const akuityOrganizationV1WorkspaceMemberRoleSchema: EnumSchema<AkuityOrganizationV1WorkspaceMemberRole> =
  s.enumOf<AkuityOrganizationV1WorkspaceMemberRole>(AkuityOrganizationV1WorkspaceMemberRole);
