import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ClusterDataSchema,
  type AkuityArgocdV1ClusterData,
} from "./akuity-argocd-v1-cluster-data.js";

export type AkuityArgocdV1CreateInstanceClusterRequest = {
  data?: AkuityArgocdV1ClusterData;
  description?: string;
  force?: boolean;
  instanceId?: string;
  name?: string;
  namespace?: string;
  namespaceScoped?: boolean;
  organizationId?: string;
  upsert?: boolean;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CreateInstanceClusterRequestSchema: Schema<AkuityArgocdV1CreateInstanceClusterRequest> =
  s.object<AkuityArgocdV1CreateInstanceClusterRequest>(
    {
      data: s.optional(s.lazy(() => akuityArgocdV1ClusterDataSchema)),
      description: s.optional(s.string()),
      force: s.optional(s.boolean()),
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      namespaceScoped: s.optional(s.boolean()),
      organizationId: s.optional(s.string()),
      upsert: s.optional(s.boolean()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
