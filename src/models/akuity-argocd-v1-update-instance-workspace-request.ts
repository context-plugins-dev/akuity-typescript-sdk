import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceWorkspaceRequest = {
  id?: string;
  newWorkspaceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceWorkspaceRequestSchema: Schema<AkuityArgocdV1UpdateInstanceWorkspaceRequest> =
  s.object<AkuityArgocdV1UpdateInstanceWorkspaceRequest>(
    {
      id: s.optional(s.string()),
      newWorkspaceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
