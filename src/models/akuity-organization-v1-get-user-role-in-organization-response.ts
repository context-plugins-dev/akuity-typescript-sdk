import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1GetUserRoleInOrganizationResponse = {
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetUserRoleInOrganizationResponseSchema: Schema<AkuityOrganizationV1GetUserRoleInOrganizationResponse> =
  s.object<AkuityOrganizationV1GetUserRoleInOrganizationResponse>(
    {
      role: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
