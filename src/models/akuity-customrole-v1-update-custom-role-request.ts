import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityCustomroleV1UpdateCustomRoleRequest = {
  description?: string;
  id?: string;
  name?: string;
  organizationId?: string;
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityCustomroleV1UpdateCustomRoleRequestSchema: Schema<AkuityCustomroleV1UpdateCustomRoleRequest> =
  s.object<AkuityCustomroleV1UpdateCustomRoleRequest>(
    {
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      policy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
