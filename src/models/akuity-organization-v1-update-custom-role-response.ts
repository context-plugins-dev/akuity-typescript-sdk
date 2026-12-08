import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1CustomRoleSchema,
  type AkuityOrganizationV1CustomRole,
} from "./akuity-organization-v1-custom-role.js";

export type AkuityOrganizationV1UpdateCustomRoleResponse = {
  customRole?: AkuityOrganizationV1CustomRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateCustomRoleResponseSchema: Schema<AkuityOrganizationV1UpdateCustomRoleResponse> =
  s.object<AkuityOrganizationV1UpdateCustomRoleResponse>(
    {
      customRole: s.optional(s.lazy(() => akuityOrganizationV1CustomRoleSchema)),
    },
    { additionalProperties: s.json() },
  );
