import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ArgoCdConfigMapSchema,
  type AkuityArgocdV1ArgoCdConfigMap,
} from "./akuity-argocd-v1-argo-cd-config-map.js";
import {
  akuityArgocdV1ArgoCdrbacConfigMapSchema,
  type AkuityArgocdV1ArgoCdrbacConfigMap,
} from "./akuity-argocd-v1-argo-cdrbac-config-map.js";
import {
  akuityArgocdV1InstanceInfoSchema,
  type AkuityArgocdV1InstanceInfo,
} from "./akuity-argocd-v1-instance-info.js";
import {
  akuityArgocdV1InstanceSpecSchema,
  type AkuityArgocdV1InstanceSpec,
} from "./akuity-argocd-v1-instance-spec.js";
import {
  akuityTypesStatusHealthV1StatusSchema,
  type AkuityTypesStatusHealthV1Status,
} from "./akuity-types-status-health-v1-status.js";
import {
  akuityTypesStatusReconciliationV1StatusSchema,
  type AkuityTypesStatusReconciliationV1Status,
} from "./akuity-types-status-reconciliation-v1-status.js";

export type AkuityArgocdV1Instance = {
  clusterCount?: number;
  config?: AkuityArgocdV1ArgoCdConfigMap;
  deleteTime?: Date;
  description?: string;
  generation?: number;
  healthStatus?: AkuityTypesStatusHealthV1Status;
  hostname?: string;
  id?: string;
  info?: AkuityArgocdV1InstanceInfo;
  name?: string;
  notIntegrationClusterCount?: number;
  ownerOrganizationName?: string;
  rbacConfig?: AkuityArgocdV1ArgoCdrbacConfigMap;
  recentProcessedEventId?: number;
  reconciliationStatus?: AkuityTypesStatusReconciliationV1Status;
  secrets?: Record<string, string>;
  shard?: string;
  spec?: AkuityArgocdV1InstanceSpec;
  unsupportedVersion?: boolean;
  version?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1InstanceSchema: Schema<AkuityArgocdV1Instance> = s.object<AkuityArgocdV1Instance>(
  {
    clusterCount: s.optional(s.int()),
    config: s.optional(s.lazy(() => akuityArgocdV1ArgoCdConfigMapSchema)),
    deleteTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    generation: s.optional(s.int()),
    healthStatus: s.optional(s.lazy(() => akuityTypesStatusHealthV1StatusSchema)),
    hostname: s.optional(s.string()),
    id: s.optional(s.string()),
    info: s.optional(s.lazy(() => akuityArgocdV1InstanceInfoSchema)),
    name: s.optional(s.string()),
    notIntegrationClusterCount: s.optional(s.int()),
    ownerOrganizationName: s.optional(s.string()),
    rbacConfig: s.optional(s.lazy(() => akuityArgocdV1ArgoCdrbacConfigMapSchema)),
    recentProcessedEventId: s.optional(s.int()),
    reconciliationStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusSchema)),
    secrets: s.optional(s.record(s.string(), s.string())),
    shard: s.optional(s.string()),
    spec: s.optional(s.lazy(() => akuityArgocdV1InstanceSpecSchema)),
    unsupportedVersion: s.optional(s.boolean()),
    version: s.optional(s.string()),
    workspaceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
