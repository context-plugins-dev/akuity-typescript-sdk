import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberRefSchema,
  type AkuityOrganizationV1WorkspaceMemberRef,
} from "./akuity-organization-v1-workspace-member-ref.js";

export type AkuityOrganizationV1AddWorkspaceMemberRequest = {
  memberRef?: AkuityOrganizationV1WorkspaceMemberRef;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AddWorkspaceMemberRequestSchema: Schema<AkuityOrganizationV1AddWorkspaceMemberRequest> =
  s.object<AkuityOrganizationV1AddWorkspaceMemberRequest>(
    {
      memberRef: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceMemberRefSchema)),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
