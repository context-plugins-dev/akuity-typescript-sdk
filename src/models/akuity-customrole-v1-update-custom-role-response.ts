import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityCustomroleV1CustomRoleSchema,
  type AkuityCustomroleV1CustomRole,
} from "./akuity-customrole-v1-custom-role.js";

export type AkuityCustomroleV1UpdateCustomRoleResponse = {
  customRole?: AkuityCustomroleV1CustomRole;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityCustomroleV1UpdateCustomRoleResponseSchema: Schema<AkuityCustomroleV1UpdateCustomRoleResponse> =
  s.object<AkuityCustomroleV1UpdateCustomRoleResponse>(
    {
      customRole: s.optional(s.lazy(() => akuityCustomroleV1CustomRoleSchema)),
    },
    { additionalProperties: s.json() },
  );
