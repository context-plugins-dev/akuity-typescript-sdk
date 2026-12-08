import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityAccesscontrolV1PermissionsSchema,
  type AkuityAccesscontrolV1Permissions,
} from "./akuity-accesscontrol-v1-permissions.js";

export type AkuityApikeyV1ApiKey = {
  createTime?: Date;
  description?: string;
  expireTime?: Date;
  id?: string;
  organizationId?: string;
  permissions?: AkuityAccesscontrolV1Permissions;
  secret?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityApikeyV1ApiKeySchema: Schema<AkuityApikeyV1ApiKey> = s.object<AkuityApikeyV1ApiKey>(
  {
    createTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    expireTime: s.optional(s.dateTime()),
    id: s.optional(s.string()),
    organizationId: s.optional(s.string()),
    permissions: s.optional(s.lazy(() => akuityAccesscontrolV1PermissionsSchema)),
    secret: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
