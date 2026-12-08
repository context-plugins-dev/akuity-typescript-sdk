import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest = {
  allClusters?: boolean;
  clusterNames?: string[];
  instanceId?: string;
  newVersion?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceClustersAgentVersionRequestSchema: Schema<AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest> =
  s.object<AkuityArgocdV1UpdateInstanceClustersAgentVersionRequest>(
    {
      allClusters: s.optional(s.boolean()),
      clusterNames: s.optional(s.array(s.string())),
      instanceId: s.optional(s.string()),
      newVersion: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
