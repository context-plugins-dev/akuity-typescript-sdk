import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1CustomRoleSchema,
  type AkuityOrganizationV1CustomRole,
} from "./akuity-organization-v1-custom-role.js";

export type AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse = {
  customRole?: AkuityOrganizationV1CustomRole;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateWorkspaceCustomRoleResponseSchema: Schema<AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse> =
  s.object<AkuityOrganizationV1UpdateWorkspaceCustomRoleResponse>(
    {
      customRole: s.optional(s.lazy(() => akuityOrganizationV1CustomRoleSchema)),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
