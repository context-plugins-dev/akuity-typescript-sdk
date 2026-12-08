import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberRoleSchema,
  type AkuityOrganizationV1WorkspaceMemberRole,
} from "./akuity-organization-v1-workspace-member-role.js";

export type AkuityOrganizationV1WorkspaceMemberRef = {
  role?: AkuityOrganizationV1WorkspaceMemberRole;
  teamName?: string;
  userEmail?: string;
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WorkspaceMemberRefSchema: Schema<AkuityOrganizationV1WorkspaceMemberRef> =
  s.object<AkuityOrganizationV1WorkspaceMemberRef>(
    {
      role: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceMemberRoleSchema)),
      teamName: s.optional(s.string()),
      userEmail: s.optional(s.string()),
      userId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
