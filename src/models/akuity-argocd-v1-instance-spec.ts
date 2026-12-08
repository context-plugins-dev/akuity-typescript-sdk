import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AgentPermissionsRuleSchema,
  type AkuityArgocdV1AgentPermissionsRule,
} from "./akuity-argocd-v1-agent-permissions-rule.js";
import {
  akuityArgocdV1AkuityIntelligenceExtensionSchema,
  type AkuityArgocdV1AkuityIntelligenceExtension,
} from "./akuity-argocd-v1-akuity-intelligence-extension.js";
import {
  akuityArgocdV1AppInAnyNamespaceConfigSchema,
  type AkuityArgocdV1AppInAnyNamespaceConfig,
} from "./akuity-argocd-v1-app-in-any-namespace-config.js";
import {
  akuityArgocdV1AppReconciliationsRateLimitingSchema,
  type AkuityArgocdV1AppReconciliationsRateLimiting,
} from "./akuity-argocd-v1-app-reconciliations-rate-limiting.js";
import {
  akuityArgocdV1AppSetDelegateSchema,
  type AkuityArgocdV1AppSetDelegate,
} from "./akuity-argocd-v1-app-set-delegate.js";
import {
  akuityArgocdV1ApplicationSetExtensionSchema,
  type AkuityArgocdV1ApplicationSetExtension,
} from "./akuity-argocd-v1-application-set-extension.js";
import {
  akuityArgocdV1AppsetPluginsSchema,
  type AkuityArgocdV1AppsetPlugins,
} from "./akuity-argocd-v1-appset-plugins.js";
import {
  akuityArgocdV1AppsetPolicySchema,
  type AkuityArgocdV1AppsetPolicy,
} from "./akuity-argocd-v1-appset-policy.js";
import {
  akuityArgocdV1ArgoCdExtensionInstallEntrySchema,
  type AkuityArgocdV1ArgoCdExtensionInstallEntry,
} from "./akuity-argocd-v1-argo-cd-extension-install-entry.js";
import {
  akuityArgocdV1ClusterAddonsExtensionSchema,
  type AkuityArgocdV1ClusterAddonsExtension,
} from "./akuity-argocd-v1-cluster-addons-extension.js";
import {
  akuityArgocdV1ClusterCustomizationSchema,
  type AkuityArgocdV1ClusterCustomization,
} from "./akuity-argocd-v1-cluster-customization.js";
import {
  akuityArgocdV1CrossplaneExtensionSchema,
  type AkuityArgocdV1CrossplaneExtension,
} from "./akuity-argocd-v1-crossplane-extension.js";
import {
  akuityArgocdV1CustomDeprecatedApiSchema,
  type AkuityArgocdV1CustomDeprecatedApi,
} from "./akuity-argocd-v1-custom-deprecated-api.js";
import {
  akuityArgocdV1HostAliasesSchema,
  type AkuityArgocdV1HostAliases,
} from "./akuity-argocd-v1-host-aliases.js";
import {
  akuityArgocdV1ImageUpdaterDelegateSchema,
  type AkuityArgocdV1ImageUpdaterDelegate,
} from "./akuity-argocd-v1-image-updater-delegate.js";
import {
  akuityArgocdV1IpAllowListEntrySchema,
  type AkuityArgocdV1IpAllowListEntry,
} from "./akuity-argocd-v1-ip-allow-list-entry.js";
import {
  akuityArgocdV1KubeVisionConfigSchema,
  type AkuityArgocdV1KubeVisionConfig,
} from "./akuity-argocd-v1-kube-vision-config.js";
import {
  akuityArgocdV1RepoServerDelegateSchema,
  type AkuityArgocdV1RepoServerDelegate,
} from "./akuity-argocd-v1-repo-server-delegate.js";
import {
  akuityArgocdV1SecretsManagementConfigSchema,
  type AkuityArgocdV1SecretsManagementConfig,
} from "./akuity-argocd-v1-secrets-management-config.js";

export type AkuityArgocdV1InstanceSpec = {
  agentPermissionsRules?: AkuityArgocdV1AgentPermissionsRule[];
  akuityIntelligenceExtension?: AkuityArgocdV1AkuityIntelligenceExtension;
  appInAnyNamespaceConfig?: AkuityArgocdV1AppInAnyNamespaceConfig;
  appReconciliationsRateLimiting?: AkuityArgocdV1AppReconciliationsRateLimiting;
  appSetDelegate?: AkuityArgocdV1AppSetDelegate;
  applicationSetExtension?: AkuityArgocdV1ApplicationSetExtension;
  appsetPlugins?: AkuityArgocdV1AppsetPlugins[];
  appsetPolicy?: AkuityArgocdV1AppsetPolicy;
  appsetProgressiveSyncsEnabled?: boolean;
  assistantExtensionEnabled?: boolean;
  auditExtensionEnabled?: boolean;
  backendIpAllowListEnabled?: boolean;
  basepath?: string;
  clusterAddonsExtension?: AkuityArgocdV1ClusterAddonsExtension;
  clusterCustomizationDefaults?: AkuityArgocdV1ClusterCustomization;
  crossplaneExtension?: AkuityArgocdV1CrossplaneExtension;
  customDeprecatedApis?: AkuityArgocdV1CustomDeprecatedApi[];
  declarativeManagementEnabled?: boolean;
  extensions?: AkuityArgocdV1ArgoCdExtensionInstallEntry[];
  fqdn?: string;
  hostAliases?: AkuityArgocdV1HostAliases[];
  imageUpdaterDelegate?: AkuityArgocdV1ImageUpdaterDelegate;
  imageUpdaterEnabled?: boolean;
  imageUpdaterVersion?: string;
  ipAllowList?: AkuityArgocdV1IpAllowListEntry[];
  kubeVisionConfig?: AkuityArgocdV1KubeVisionConfig;
  metricsIngressPasswordHash?: string;
  metricsIngressUsername?: string;
  multiClusterK8SDashboardEnabled?: boolean;
  privilegedNotificationCluster?: string;
  repoServerDelegate?: AkuityArgocdV1RepoServerDelegate;
  secrets?: AkuityArgocdV1SecretsManagementConfig;
  subdomain?: string;
  syncHistoryExtensionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1InstanceSpecSchema: Schema<AkuityArgocdV1InstanceSpec> =
  s.object<AkuityArgocdV1InstanceSpec>(
    {
      agentPermissionsRules: s.optional(s.array(s.lazy(() => akuityArgocdV1AgentPermissionsRuleSchema))),
      akuityIntelligenceExtension: s.optional(s.lazy(() => akuityArgocdV1AkuityIntelligenceExtensionSchema)),
      appInAnyNamespaceConfig: s.optional(s.lazy(() => akuityArgocdV1AppInAnyNamespaceConfigSchema)),
      appReconciliationsRateLimiting: s.optional(
        s.lazy(() => akuityArgocdV1AppReconciliationsRateLimitingSchema),
      ),
      appSetDelegate: s.optional(s.lazy(() => akuityArgocdV1AppSetDelegateSchema)),
      applicationSetExtension: s.optional(s.lazy(() => akuityArgocdV1ApplicationSetExtensionSchema)),
      appsetPlugins: s.optional(s.array(s.lazy(() => akuityArgocdV1AppsetPluginsSchema))),
      appsetPolicy: s.optional(s.lazy(() => akuityArgocdV1AppsetPolicySchema)),
      appsetProgressiveSyncsEnabled: s.optional(s.boolean()),
      assistantExtensionEnabled: s.optional(s.boolean()),
      auditExtensionEnabled: s.optional(s.boolean()),
      backendIpAllowListEnabled: s.optional(s.boolean()),
      basepath: s.optional(s.string()),
      clusterAddonsExtension: s.optional(s.lazy(() => akuityArgocdV1ClusterAddonsExtensionSchema)),
      clusterCustomizationDefaults: s.optional(s.lazy(() => akuityArgocdV1ClusterCustomizationSchema)),
      crossplaneExtension: s.optional(s.lazy(() => akuityArgocdV1CrossplaneExtensionSchema)),
      customDeprecatedApis: s.optional(s.array(s.lazy(() => akuityArgocdV1CustomDeprecatedApiSchema))),
      declarativeManagementEnabled: s.optional(s.boolean()),
      extensions: s.optional(s.array(s.lazy(() => akuityArgocdV1ArgoCdExtensionInstallEntrySchema))),
      fqdn: s.optional(s.string()),
      hostAliases: s.optional(s.array(s.lazy(() => akuityArgocdV1HostAliasesSchema))),
      imageUpdaterDelegate: s.optional(s.lazy(() => akuityArgocdV1ImageUpdaterDelegateSchema)),
      imageUpdaterEnabled: s.optional(s.boolean()),
      imageUpdaterVersion: s.optional(s.string()),
      ipAllowList: s.optional(s.array(s.lazy(() => akuityArgocdV1IpAllowListEntrySchema))),
      kubeVisionConfig: s.optional(s.lazy(() => akuityArgocdV1KubeVisionConfigSchema)),
      metricsIngressPasswordHash: s.optional(s.string()),
      metricsIngressUsername: s.optional(s.string()),
      multiClusterK8SDashboardEnabled: s.optional(s.boolean()),
      privilegedNotificationCluster: s.optional(s.string()),
      repoServerDelegate: s.optional(s.lazy(() => akuityArgocdV1RepoServerDelegateSchema)),
      secrets: s.optional(s.lazy(() => akuityArgocdV1SecretsManagementConfigSchema)),
      subdomain: s.optional(s.string()),
      syncHistoryExtensionEnabled: s.optional(s.boolean()),
      _keysMap: {
        multiClusterK8SDashboardEnabled: "multiClusterK8sDashboardEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
