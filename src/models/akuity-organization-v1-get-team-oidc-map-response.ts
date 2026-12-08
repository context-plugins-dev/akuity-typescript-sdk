import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetTeamOidcMapResponse = {
  entries?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetTeamOidcMapResponseSchema: Schema<AkuityOrganizationV1GetTeamOidcMapResponse> =
  s.object<AkuityOrganizationV1GetTeamOidcMapResponse>(
    {
      entries: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
