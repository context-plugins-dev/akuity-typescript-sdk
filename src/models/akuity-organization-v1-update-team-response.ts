import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1UserTeamSchema,
  type AkuityOrganizationV1UserTeam,
} from "./akuity-organization-v1-user-team.js";

export type AkuityOrganizationV1UpdateTeamResponse = {
  userTeam?: AkuityOrganizationV1UserTeam;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateTeamResponseSchema: Schema<AkuityOrganizationV1UpdateTeamResponse> =
  s.object<AkuityOrganizationV1UpdateTeamResponse>(
    {
      userTeam: s.optional(s.lazy(() => akuityOrganizationV1UserTeamSchema)),
    },
    { additionalProperties: s.json() },
  );
