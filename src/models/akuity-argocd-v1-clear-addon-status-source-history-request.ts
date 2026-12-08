import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClearAddonStatusSourceHistoryRequest = {
  id?: string;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClearAddonStatusSourceHistoryRequestSchema: Schema<AkuityArgocdV1ClearAddonStatusSourceHistoryRequest> =
  s.object<AkuityArgocdV1ClearAddonStatusSourceHistoryRequest>(
    {
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
