import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1UserTeamSchema,
  type AkuityOrganizationV1UserTeam,
} from "./akuity-organization-v1-user-team.js";

export type AkuityOrganizationV1ListTeamsResponse = {
  count?: string;
  userTeams?: AkuityOrganizationV1UserTeam[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListTeamsResponseSchema: Schema<AkuityOrganizationV1ListTeamsResponse> =
  s.object<AkuityOrganizationV1ListTeamsResponse>(
    {
      count: s.optional(s.string()),
      userTeams: s.optional(s.array(s.lazy(() => akuityOrganizationV1UserTeamSchema))),
    },
    { additionalProperties: s.json() },
  );
