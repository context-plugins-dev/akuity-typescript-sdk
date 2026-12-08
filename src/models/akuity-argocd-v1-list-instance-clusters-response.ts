import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ClusterSchema, type AkuityArgocdV1Cluster } from "./akuity-argocd-v1-cluster.js";

export type AkuityArgocdV1ListInstanceClustersResponse = {
  clusters?: AkuityArgocdV1Cluster[];
  totalCount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceClustersResponseSchema: Schema<AkuityArgocdV1ListInstanceClustersResponse> =
  s.object<AkuityArgocdV1ListInstanceClustersResponse>(
    {
      clusters: s.optional(s.array(s.lazy(() => akuityArgocdV1ClusterSchema))),
      totalCount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
