import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1WorkspaceUserMember = {
  email?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WorkspaceUserMemberSchema: Schema<AkuityOrganizationV1WorkspaceUserMember> =
  s.object<AkuityOrganizationV1WorkspaceUserMember>(
    {
      email: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
