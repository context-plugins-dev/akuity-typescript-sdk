import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1CreateInstanceRepoRequest = {
  data?: Record<string, string>;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceRepoRequestSchema: Schema<AkuityArgocdV1CreateInstanceRepoRequest> =
  s.object<AkuityArgocdV1CreateInstanceRepoRequest>(
    {
      data: s.optional(s.record(s.string(), s.string())),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
