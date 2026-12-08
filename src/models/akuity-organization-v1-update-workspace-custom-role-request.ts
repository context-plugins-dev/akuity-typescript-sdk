import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest = {
  description?: string;
  id?: string;
  name?: string;
  organizationId?: string;
  policy?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateWorkspaceCustomRoleRequestSchema: Schema<AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest> =
  s.object<AkuityOrganizationV1UpdateWorkspaceCustomRoleRequest>(
    {
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      policy: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
