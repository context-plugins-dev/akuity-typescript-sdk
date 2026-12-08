import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateOidcMapRequest = {
  entries?: Record<string, string>;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateOidcMapRequestSchema: Schema<AkuityOrganizationV1UpdateOidcMapRequest> =
  s.object<AkuityOrganizationV1UpdateOidcMapRequest>(
    {
      entries: s.optional(s.record(s.string(), s.string())),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
