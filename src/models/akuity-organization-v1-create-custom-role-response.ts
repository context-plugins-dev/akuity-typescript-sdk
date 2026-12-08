import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1CustomRoleSchema,
  type AkuityOrganizationV1CustomRole,
} from "./akuity-organization-v1-custom-role.js";

export type AkuityOrganizationV1CreateCustomRoleResponse = {
  customRole?: AkuityOrganizationV1CustomRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateCustomRoleResponseSchema: Schema<AkuityOrganizationV1CreateCustomRoleResponse> =
  s.object<AkuityOrganizationV1CreateCustomRoleResponse>(
    {
      customRole: s.optional(s.lazy(() => akuityOrganizationV1CustomRoleSchema)),
    },
    { additionalProperties: s.json() },
  );
