import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest = {
  durationSeconds?: number;
  enable?: boolean;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceClusterSupportAccessRequestSchema: Schema<AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest> =
  s.object<AkuityArgocdV1UpdateInstanceClusterSupportAccessRequest>(
    {
      durationSeconds: s.optional(s.int()),
      enable: s.optional(s.boolean()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
