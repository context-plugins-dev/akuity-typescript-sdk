import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesFeaturesV1FeatureStatusSchema,
  type AkuityTypesFeaturesV1FeatureStatus,
} from "./akuity-types-features-v1-feature-status.js";

export type AkuityTypesFeaturesV1FeatureStatuses = {
  aiAssistantStats?: AkuityTypesFeaturesV1FeatureStatus;
  aiSupportEngineer?: AkuityTypesFeaturesV1FeatureStatus;
  akiAiModelSelection?: AkuityTypesFeaturesV1FeatureStatus;
  akiPermissionModel?: AkuityTypesFeaturesV1FeatureStatus;
  akuityArgocdExtensions?: AkuityTypesFeaturesV1FeatureStatus;
  appOfApps?: AkuityTypesFeaturesV1FeatureStatus;
  applicationSetController?: AkuityTypesFeaturesV1FeatureStatus;
  argocdAgentStateReplication?: AkuityTypesFeaturesV1FeatureStatus;
  argocdClusterIntegration?: AkuityTypesFeaturesV1FeatureStatus;
  argocdCustomDomain?: AkuityTypesFeaturesV1FeatureStatus;
  argocdCustomStyles?: AkuityTypesFeaturesV1FeatureStatus;
  argocdCustomSubdomain?: AkuityTypesFeaturesV1FeatureStatus;
  argocdDeepLinks?: AkuityTypesFeaturesV1FeatureStatus;
  argocdFlexibleArchitecture?: AkuityTypesFeaturesV1FeatureStatus;
  argocdHaControlPlane?: AkuityTypesFeaturesV1FeatureStatus;
  argocdSso?: AkuityTypesFeaturesV1FeatureStatus;
  argocdUpboundIntegration?: AkuityTypesFeaturesV1FeatureStatus;
  auditArchive?: AkuityTypesFeaturesV1FeatureStatus;
  auditRecordExport?: AkuityTypesFeaturesV1FeatureStatus;
  autoscaler?: AkuityTypesFeaturesV1FeatureStatus;
  clusterAutoscaler?: AkuityTypesFeaturesV1FeatureStatus;
  configManagementPlugins?: AkuityTypesFeaturesV1FeatureStatus;
  controllerProcessorAutoscaling?: AkuityTypesFeaturesV1FeatureStatus;
  customRoles?: AkuityTypesFeaturesV1FeatureStatus;
  dragonflyDb?: AkuityTypesFeaturesV1FeatureStatus;
  eksAddon?: AkuityTypesFeaturesV1FeatureStatus;
  fleetManagement?: AkuityTypesFeaturesV1FeatureStatus;
  k3SDbCredRotation?: AkuityTypesFeaturesV1FeatureStatus;
  k3SProxyInformers?: AkuityTypesFeaturesV1FeatureStatus;
  k3STrafficReduction?: AkuityTypesFeaturesV1FeatureStatus;
  kargo?: AkuityTypesFeaturesV1FeatureStatus;
  kargoAnalysisLogs?: AkuityTypesFeaturesV1FeatureStatus;
  kargoEnterprise?: AkuityTypesFeaturesV1FeatureStatus;
  multiClusterK8SDashboard?: AkuityTypesFeaturesV1FeatureStatus;
  multiFactorAuth?: AkuityTypesFeaturesV1FeatureStatus;
  notification?: AkuityTypesFeaturesV1FeatureStatus;
  oidcMap?: AkuityTypesFeaturesV1FeatureStatus;
  pgbouncer?: AkuityTypesFeaturesV1FeatureStatus;
  pgpool?: AkuityTypesFeaturesV1FeatureStatus;
  redisTrafficReduction?: AkuityTypesFeaturesV1FeatureStatus;
  relaxedClusterNameValidation?: AkuityTypesFeaturesV1FeatureStatus;
  scopedApiKeys?: AkuityTypesFeaturesV1FeatureStatus;
  secretManagement?: AkuityTypesFeaturesV1FeatureStatus;
  shards?: string[];
  sso?: AkuityTypesFeaturesV1FeatureStatus;
  team?: AkuityTypesFeaturesV1FeatureStatus;
  uiExtensionsV2?: AkuityTypesFeaturesV1FeatureStatus;
  workspaces?: AkuityTypesFeaturesV1FeatureStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesFeaturesV1FeatureStatusesSchema: Schema<AkuityTypesFeaturesV1FeatureStatuses> =
  s.object<AkuityTypesFeaturesV1FeatureStatuses>(
    {
      aiAssistantStats: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      aiSupportEngineer: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      akiAiModelSelection: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      akiPermissionModel: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      akuityArgocdExtensions: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      appOfApps: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      applicationSetController: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdAgentStateReplication: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdClusterIntegration: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdCustomDomain: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdCustomStyles: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdCustomSubdomain: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdDeepLinks: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdFlexibleArchitecture: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdHaControlPlane: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdSso: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      argocdUpboundIntegration: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      auditArchive: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      auditRecordExport: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      autoscaler: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      clusterAutoscaler: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      configManagementPlugins: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      controllerProcessorAutoscaling: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      customRoles: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      dragonflyDb: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      eksAddon: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      fleetManagement: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      k3SDbCredRotation: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      k3SProxyInformers: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      k3STrafficReduction: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      kargo: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      kargoAnalysisLogs: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      kargoEnterprise: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      multiClusterK8SDashboard: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      multiFactorAuth: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      notification: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      oidcMap: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      pgbouncer: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      pgpool: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      redisTrafficReduction: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      relaxedClusterNameValidation: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      scopedApiKeys: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      secretManagement: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      shards: s.optional(s.array(s.string())),
      sso: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      team: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      uiExtensionsV2: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      workspaces: s.optional(s.lazy(() => akuityTypesFeaturesV1FeatureStatusSchema)),
      _keysMap: {
        k3SDbCredRotation: "k3sDbCredRotation",
        k3SProxyInformers: "k3sProxyInformers",
        k3STrafficReduction: "k3sTrafficReduction",
        multiClusterK8SDashboard: "multiClusterK8sDashboard",
      },
    },
    { additionalProperties: s.json() },
  );
