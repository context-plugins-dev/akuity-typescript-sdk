import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1SetAgentMaintenanceModeRequest = {
  agentNames?: string[];
  allAgents?: boolean;
  expiry?: Date;
  instanceId?: string;
  maintenanceMode?: boolean;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1SetAgentMaintenanceModeRequestSchema: Schema<AkuityKargoV1SetAgentMaintenanceModeRequest> =
  s.object<AkuityKargoV1SetAgentMaintenanceModeRequest>(
    {
      agentNames: s.optional(s.array(s.string())),
      allAgents: s.optional(s.boolean()),
      expiry: s.optional(s.dateTime()),
      instanceId: s.optional(s.string()),
      maintenanceMode: s.optional(s.boolean()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
