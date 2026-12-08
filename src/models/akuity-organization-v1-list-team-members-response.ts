import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1TeamMemberSchema,
  type AkuityOrganizationV1TeamMember,
} from "./akuity-organization-v1-team-member.js";

export type AkuityOrganizationV1ListTeamMembersResponse = {
  count?: string;
  teamMembers?: AkuityOrganizationV1TeamMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListTeamMembersResponseSchema: Schema<AkuityOrganizationV1ListTeamMembersResponse> =
  s.object<AkuityOrganizationV1ListTeamMembersResponse>(
    {
      count: s.optional(s.string()),
      teamMembers: s.optional(s.array(s.lazy(() => akuityOrganizationV1TeamMemberSchema))),
    },
    { additionalProperties: s.json() },
  );
