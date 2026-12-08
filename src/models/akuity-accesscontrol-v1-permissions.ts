import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityAccesscontrolV1Permissions = {
  actions?: string[];
  customRoles?: string[];
  roles?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityAccesscontrolV1PermissionsSchema: Schema<AkuityAccesscontrolV1Permissions> =
  s.object<AkuityAccesscontrolV1Permissions>(
    {
      actions: s.optional(s.array(s.string())),
      customRoles: s.optional(s.array(s.string())),
      roles: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
