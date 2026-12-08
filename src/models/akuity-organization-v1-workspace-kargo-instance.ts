import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1WorkspaceKargoInstance = {
  id?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1WorkspaceKargoInstanceSchema: Schema<AkuityOrganizationV1WorkspaceKargoInstance> =
  s.object<AkuityOrganizationV1WorkspaceKargoInstance>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
