import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1CustomRoleSchema,
  type AkuityOrganizationV1CustomRole,
} from "./akuity-organization-v1-custom-role.js";

export type AkuityOrganizationV1ListCustomRolesResponse = {
  customRoles?: AkuityOrganizationV1CustomRole[];
  totalCount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListCustomRolesResponseSchema: Schema<AkuityOrganizationV1ListCustomRolesResponse> =
  s.object<AkuityOrganizationV1ListCustomRolesResponse>(
    {
      customRoles: s.optional(s.array(s.lazy(() => akuityOrganizationV1CustomRoleSchema))),
      totalCount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
