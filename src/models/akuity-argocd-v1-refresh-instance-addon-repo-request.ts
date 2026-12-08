import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1RefreshInstanceAddonRepoRequest = {
  id?: string;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RefreshInstanceAddonRepoRequestSchema: Schema<AkuityArgocdV1RefreshInstanceAddonRepoRequest> =
  s.object<AkuityArgocdV1RefreshInstanceAddonRepoRequest>(
    {
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
