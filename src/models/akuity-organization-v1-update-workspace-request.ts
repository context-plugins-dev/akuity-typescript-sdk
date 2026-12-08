import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateWorkspaceRequest = {
  description?: string;
  id?: string;
  name?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateWorkspaceRequestSchema: Schema<AkuityOrganizationV1UpdateWorkspaceRequest> =
  s.object<AkuityOrganizationV1UpdateWorkspaceRequest>(
    {
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
