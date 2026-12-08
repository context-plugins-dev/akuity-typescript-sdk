import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1PermissionSchema,
  type AkuityOrganizationV1Permission,
} from "./akuity-organization-v1-permission.js";

export type AkuityOrganizationV1GetOrganizationPermissionsResponse = {
  permissions?: AkuityOrganizationV1Permission[];
  rawPermissions?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetOrganizationPermissionsResponseSchema: Schema<AkuityOrganizationV1GetOrganizationPermissionsResponse> =
  s.object<AkuityOrganizationV1GetOrganizationPermissionsResponse>(
    {
      permissions: s.optional(s.array(s.lazy(() => akuityOrganizationV1PermissionSchema))),
      rawPermissions: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
