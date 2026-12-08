import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1CreateInstanceRequest = {
  description?: string;
  name?: string;
  organizationId?: string;
  shard?: string;
  version?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceRequestSchema: Schema<AkuityArgocdV1CreateInstanceRequest> =
  s.object<AkuityArgocdV1CreateInstanceRequest>(
    {
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      shard: s.optional(s.string()),
      version: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
