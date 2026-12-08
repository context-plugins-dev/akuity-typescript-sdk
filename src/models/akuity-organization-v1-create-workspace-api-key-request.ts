import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityAccesscontrolV1PermissionsSchema,
  type AkuityAccesscontrolV1Permissions,
} from "./akuity-accesscontrol-v1-permissions.js";

export type AkuityOrganizationV1CreateWorkspaceApiKeyRequest = {
  description?: string;
  expireInDuration?: string;
  id?: string;
  permissions?: AkuityAccesscontrolV1Permissions;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateWorkspaceApiKeyRequestSchema: Schema<AkuityOrganizationV1CreateWorkspaceApiKeyRequest> =
  s.object<AkuityOrganizationV1CreateWorkspaceApiKeyRequest>(
    {
      description: s.optional(s.string()),
      expireInDuration: s.optional(s.string()),
      id: s.optional(s.string()),
      permissions: s.optional(s.lazy(() => akuityAccesscontrolV1PermissionsSchema)),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
