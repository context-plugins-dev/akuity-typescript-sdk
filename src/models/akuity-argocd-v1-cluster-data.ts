import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AutoScalerConfigSchema,
  type AkuityArgocdV1AutoScalerConfig,
} from "./akuity-argocd-v1-auto-scaler-config.js";
import {
  akuityArgocdV1ClusterArgoCdNotificationsSettingsSchema,
  type AkuityArgocdV1ClusterArgoCdNotificationsSettings,
} from "./akuity-argocd-v1-cluster-argo-cd-notifications-settings.js";
import {
  akuityArgocdV1ClusterCompatibilitySchema,
  type AkuityArgocdV1ClusterCompatibility,
} from "./akuity-argocd-v1-cluster-compatibility.js";
import {
  akuityArgocdV1ClusterSizeSchema,
  type AkuityArgocdV1ClusterSize,
} from "./akuity-argocd-v1-cluster-size.js";
import {
  akuityArgocdV1DirectClusterSpecSchema,
  type AkuityArgocdV1DirectClusterSpec,
} from "./akuity-argocd-v1-direct-cluster-spec.js";
import {
  akuityArgocdV1ManagedClusterConfigSchema,
  type AkuityArgocdV1ManagedClusterConfig,
} from "./akuity-argocd-v1-managed-cluster-config.js";

export type AkuityArgocdV1ClusterData = {
  annotations?: Record<string, string>;
  appReplication?: boolean;
  argocdNotificationsSettings?: AkuityArgocdV1ClusterArgoCdNotificationsSettings;
  autoUpgradeDisabled?: boolean;
  autoscalerConfig?: AkuityArgocdV1AutoScalerConfig;
  compatibility?: AkuityArgocdV1ClusterCompatibility;
  datadogAnnotationsEnabled?: boolean;
  directClusterSpec?: AkuityArgocdV1DirectClusterSpec;
  eksAddonEnabled?: boolean;
  kustomization?: Record<string, unknown>;
  labels?: Record<string, string>;
  maintenanceMode?: boolean;
  maintenanceModeExpiry?: Date;
  managedClusterConfig?: AkuityArgocdV1ManagedClusterConfig;
  multiClusterK8SDashboardEnabled?: boolean;
  namespace?: string;
  namespaceScoped?: boolean;
  project?: string;
  redisTunneling?: boolean;
  serverSideDiffEnabled?: boolean;
  size?: AkuityArgocdV1ClusterSize;
  targetVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterDataSchema: Schema<AkuityArgocdV1ClusterData> =
  s.object<AkuityArgocdV1ClusterData>(
    {
      annotations: s.optional(s.record(s.string(), s.string())),
      appReplication: s.optional(s.boolean()),
      argocdNotificationsSettings: s.optional(
        s.lazy(() => akuityArgocdV1ClusterArgoCdNotificationsSettingsSchema),
      ),
      autoUpgradeDisabled: s.optional(s.boolean()),
      autoscalerConfig: s.optional(s.lazy(() => akuityArgocdV1AutoScalerConfigSchema)),
      compatibility: s.optional(s.lazy(() => akuityArgocdV1ClusterCompatibilitySchema)),
      datadogAnnotationsEnabled: s.optional(s.boolean()),
      directClusterSpec: s.optional(s.lazy(() => akuityArgocdV1DirectClusterSpecSchema)),
      eksAddonEnabled: s.optional(s.boolean()),
      kustomization: s.optional(s.record(s.string(), s.unknown())),
      labels: s.optional(s.record(s.string(), s.string())),
      maintenanceMode: s.optional(s.boolean()),
      maintenanceModeExpiry: s.optional(s.dateTime()),
      managedClusterConfig: s.optional(s.lazy(() => akuityArgocdV1ManagedClusterConfigSchema)),
      multiClusterK8SDashboardEnabled: s.optional(s.boolean()),
      namespace: s.optional(s.string()),
      namespaceScoped: s.optional(s.boolean()),
      project: s.optional(s.string()),
      redisTunneling: s.optional(s.boolean()),
      serverSideDiffEnabled: s.optional(s.boolean()),
      size: s.optional(s.lazy(() => akuityArgocdV1ClusterSizeSchema)),
      targetVersion: s.optional(s.string()),
      _keysMap: {
        multiClusterK8SDashboardEnabled: "multiClusterK8sDashboardEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
