import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1Permission = {
  action?: string;
  object?: string;
  resource?: string;
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1PermissionSchema: Schema<AkuityOrganizationV1Permission> =
  s.object<AkuityOrganizationV1Permission>(
    {
      action: s.optional(s.string()),
      object: s.optional(s.string()),
      resource: s.optional(s.string()),
      role: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
