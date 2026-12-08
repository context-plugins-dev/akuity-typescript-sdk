import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityAccesscontrolV1PermissionsSchema,
  type AkuityAccesscontrolV1Permissions,
} from "./akuity-accesscontrol-v1-permissions.js";

export type AkuityOrganizationV1CreateOrganizationApiKeyRequest = {
  description?: string;
  expireInDuration?: string;
  id?: string;
  permissions?: AkuityAccesscontrolV1Permissions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateOrganizationApiKeyRequestSchema: Schema<AkuityOrganizationV1CreateOrganizationApiKeyRequest> =
  s.object<AkuityOrganizationV1CreateOrganizationApiKeyRequest>(
    {
      description: s.optional(s.string()),
      expireInDuration: s.optional(s.string()),
      id: s.optional(s.string()),
      permissions: s.optional(s.lazy(() => akuityAccesscontrolV1PermissionsSchema)),
    },
    { additionalProperties: s.json() },
  );
