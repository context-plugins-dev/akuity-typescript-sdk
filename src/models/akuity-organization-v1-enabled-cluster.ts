import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1EnabledCluster = {
  clusterId?: string;
  clusterName?: string;
  instanceId?: string;
  instanceName?: string;
  isDegraded?: boolean;
  isDirectCluster?: boolean;
  isEnabled?: boolean;
  labels?: Record<string, string>;
  lastConnectTime?: string;
  lastRefreshTime?: string;
  metricServerUnavailable?: boolean;
  shard?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1EnabledClusterSchema: Schema<AkuityOrganizationV1EnabledCluster> =
  s.object<AkuityOrganizationV1EnabledCluster>(
    {
      clusterId: s.optional(s.string()),
      clusterName: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      instanceName: s.optional(s.string()),
      isDegraded: s.optional(s.boolean()),
      isDirectCluster: s.optional(s.boolean()),
      isEnabled: s.optional(s.boolean()),
      labels: s.optional(s.record(s.string(), s.string())),
      lastConnectTime: s.optional(s.string()),
      lastRefreshTime: s.optional(s.string()),
      metricServerUnavailable: s.optional(s.boolean()),
      shard: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
