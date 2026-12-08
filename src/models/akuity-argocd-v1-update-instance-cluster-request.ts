import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ClusterDataSchema,
  type AkuityArgocdV1ClusterData,
} from "./akuity-argocd-v1-cluster-data.js";

export type AkuityArgocdV1UpdateInstanceClusterRequest = {
  data?: AkuityArgocdV1ClusterData;
  description?: string;
  force?: boolean;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceClusterRequestSchema: Schema<AkuityArgocdV1UpdateInstanceClusterRequest> =
  s.object<AkuityArgocdV1UpdateInstanceClusterRequest>(
    {
      data: s.optional(s.lazy(() => akuityArgocdV1ClusterDataSchema)),
      description: s.optional(s.string()),
      force: s.optional(s.boolean()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
