import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1RegenerateInstanceAccountPasswordRequest = {
  instanceId?: string;
  name?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RegenerateInstanceAccountPasswordRequestSchema: Schema<AkuityArgocdV1RegenerateInstanceAccountPasswordRequest> =
  s.object<AkuityArgocdV1RegenerateInstanceAccountPasswordRequest>(
    {
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
