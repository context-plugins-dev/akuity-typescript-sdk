import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ClusterSchema, type AkuityArgocdV1Cluster } from "./akuity-argocd-v1-cluster.js";

export type AkuityArgocdV1UpdateInstanceClusterResponse = {
  cluster?: AkuityArgocdV1Cluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceClusterResponseSchema: Schema<AkuityArgocdV1UpdateInstanceClusterResponse> =
  s.object<AkuityArgocdV1UpdateInstanceClusterResponse>(
    {
      cluster: s.optional(s.lazy(() => akuityArgocdV1ClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
