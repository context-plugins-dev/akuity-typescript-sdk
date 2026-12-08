import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetOidcMapResponse = {
  entries?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetOidcMapResponseSchema: Schema<AkuityOrganizationV1GetOidcMapResponse> =
  s.object<AkuityOrganizationV1GetOidcMapResponse>(
    {
      entries: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
