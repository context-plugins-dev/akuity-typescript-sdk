import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AssignWorkspaceSchema,
  type AkuityOrganizationV1AssignWorkspace,
} from "./akuity-organization-v1-assign-workspace.js";

export type AkuityOrganizationV1InviteMembersInfo = {
  teams?: string[];
  workspaces?: AkuityOrganizationV1AssignWorkspace[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1InviteMembersInfoSchema: Schema<AkuityOrganizationV1InviteMembersInfo> =
  s.object<AkuityOrganizationV1InviteMembersInfo>(
    {
      teams: s.optional(s.array(s.string())),
      workspaces: s.optional(s.array(s.lazy(() => akuityOrganizationV1AssignWorkspaceSchema))),
    },
    { additionalProperties: s.json() },
  );
