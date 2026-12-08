import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1WorkspaceMemberSchema,
  type AkuityOrganizationV1WorkspaceMember,
} from "./akuity-organization-v1-workspace-member.js";

export type AkuityOrganizationV1UpdateWorkspaceMemberResponse = {
  workspaceMember?: AkuityOrganizationV1WorkspaceMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateWorkspaceMemberResponseSchema: Schema<AkuityOrganizationV1UpdateWorkspaceMemberResponse> =
  s.object<AkuityOrganizationV1UpdateWorkspaceMemberResponse>(
    {
      workspaceMember: s.optional(s.lazy(() => akuityOrganizationV1WorkspaceMemberSchema)),
    },
    { additionalProperties: s.json() },
  );
