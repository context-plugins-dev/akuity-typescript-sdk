import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1TeamMemberSchema,
  type AkuityOrganizationV1TeamMember,
} from "./akuity-organization-v1-team-member.js";

export type AkuityOrganizationV1GetTeamMemberResponse = {
  teamMember?: AkuityOrganizationV1TeamMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetTeamMemberResponseSchema: Schema<AkuityOrganizationV1GetTeamMemberResponse> =
  s.object<AkuityOrganizationV1GetTeamMemberResponse>(
    {
      teamMember: s.optional(s.lazy(() => akuityOrganizationV1TeamMemberSchema)),
    },
    { additionalProperties: s.json() },
  );
