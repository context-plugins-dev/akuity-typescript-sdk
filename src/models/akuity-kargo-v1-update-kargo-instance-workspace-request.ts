import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1UpdateKargoInstanceWorkspaceRequest = {
  id?: string;
  newWorkspaceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1UpdateKargoInstanceWorkspaceRequestSchema: Schema<AkuityKargoV1UpdateKargoInstanceWorkspaceRequest> =
  s.object<AkuityKargoV1UpdateKargoInstanceWorkspaceRequest>(
    {
      id: s.optional(s.string()),
      newWorkspaceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
