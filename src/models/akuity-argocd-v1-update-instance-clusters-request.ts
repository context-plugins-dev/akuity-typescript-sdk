import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ClusterCustomizationSchema,
  type AkuityArgocdV1ClusterCustomization,
} from "./akuity-argocd-v1-cluster-customization.js";

export type AkuityArgocdV1UpdateInstanceClustersRequest = {
  clusterCustomizations?: AkuityArgocdV1ClusterCustomization;
  id?: string;
  multiClusterK8SDashboardEnabled?: boolean;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceClustersRequestSchema: Schema<AkuityArgocdV1UpdateInstanceClustersRequest> =
  s.object<AkuityArgocdV1UpdateInstanceClustersRequest>(
    {
      clusterCustomizations: s.optional(s.lazy(() => akuityArgocdV1ClusterCustomizationSchema)),
      id: s.optional(s.string()),
      multiClusterK8SDashboardEnabled: s.optional(s.boolean()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
      _keysMap: {
        multiClusterK8SDashboardEnabled: "multiClusterK8sDashboardEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
