import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1CreateWorkspaceRequest = {
  description?: string;
  name?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateWorkspaceRequestSchema: Schema<AkuityOrganizationV1CreateWorkspaceRequest> =
  s.object<AkuityOrganizationV1CreateWorkspaceRequest>(
    {
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
