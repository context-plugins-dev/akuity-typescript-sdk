import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1UpdateInstanceAgentVersionRequest = {
  agentNames?: string[];
  allAgents?: boolean;
  instanceId?: string;
  newVersion?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1UpdateInstanceAgentVersionRequestSchema: Schema<AkuityKargoV1UpdateInstanceAgentVersionRequest> =
  s.object<AkuityKargoV1UpdateInstanceAgentVersionRequest>(
    {
      agentNames: s.optional(s.array(s.string())),
      allAgents: s.optional(s.boolean()),
      instanceId: s.optional(s.string()),
      newVersion: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
