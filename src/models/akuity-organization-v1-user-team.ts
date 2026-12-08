import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1TeamSchema,
  type AkuityOrganizationV1Team,
} from "./akuity-organization-v1-team.js";

export type AkuityOrganizationV1UserTeam = {
  customRoles?: string[];
  isMember?: boolean;
  team?: AkuityOrganizationV1Team;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UserTeamSchema: Schema<AkuityOrganizationV1UserTeam> =
  s.object<AkuityOrganizationV1UserTeam>(
    {
      customRoles: s.optional(s.array(s.string())),
      isMember: s.optional(s.boolean()),
      team: s.optional(s.lazy(() => akuityOrganizationV1TeamSchema)),
    },
    { additionalProperties: s.json() },
  );
