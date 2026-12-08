import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateTeamOidcMapRequest = {
  entries?: Record<string, string>;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateTeamOidcMapRequestSchema: Schema<AkuityOrganizationV1UpdateTeamOidcMapRequest> =
  s.object<AkuityOrganizationV1UpdateTeamOidcMapRequest>(
    {
      entries: s.optional(s.record(s.string(), s.string())),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
