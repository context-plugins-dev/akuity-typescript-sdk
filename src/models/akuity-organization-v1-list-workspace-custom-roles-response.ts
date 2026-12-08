import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1CustomRoleSchema,
  type AkuityOrganizationV1CustomRole,
} from "./akuity-organization-v1-custom-role.js";

export type AkuityOrganizationV1ListWorkspaceCustomRolesResponse = {
  customRoles?: AkuityOrganizationV1CustomRole[];
  totalCount?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListWorkspaceCustomRolesResponseSchema: Schema<AkuityOrganizationV1ListWorkspaceCustomRolesResponse> =
  s.object<AkuityOrganizationV1ListWorkspaceCustomRolesResponse>(
    {
      customRoles: s.optional(s.array(s.lazy(() => akuityOrganizationV1CustomRoleSchema))),
      totalCount: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
