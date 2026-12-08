import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceAccountPasswordRequest = {
  instanceId?: string;
  name?: string;
  organizationId?: string;
  password?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceAccountPasswordRequestSchema: Schema<AkuityArgocdV1UpdateInstanceAccountPasswordRequest> =
  s.object<AkuityArgocdV1UpdateInstanceAccountPasswordRequest>(
    {
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      password: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
