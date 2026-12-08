import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ArgoCdAlertConfigSchema,
  type AkuityArgocdV1ArgoCdAlertConfig,
} from "./akuity-argocd-v1-argo-cd-alert-config.js";
import {
  akuityArgocdV1ArgoCdBannerConfigSchema,
  type AkuityArgocdV1ArgoCdBannerConfig,
} from "./akuity-argocd-v1-argo-cd-banner-config.js";
import {
  akuityArgocdV1ArgoCdDeepLinksSchema,
  type AkuityArgocdV1ArgoCdDeepLinks,
} from "./akuity-argocd-v1-argo-cd-deep-links.js";
import {
  akuityArgocdV1ArgoCdGoogleAnalyticsConfigSchema,
  type AkuityArgocdV1ArgoCdGoogleAnalyticsConfig,
} from "./akuity-argocd-v1-argo-cd-google-analytics-config.js";
import {
  akuityArgocdV1ArgoCdHelmSettingsSchema,
  type AkuityArgocdV1ArgoCdHelmSettings,
} from "./akuity-argocd-v1-argo-cd-helm-settings.js";
import {
  akuityArgocdV1ArgoCdKustomizeSettingsSchema,
  type AkuityArgocdV1ArgoCdKustomizeSettings,
} from "./akuity-argocd-v1-argo-cd-kustomize-settings.js";
import {
  akuityArgocdV1ArgoCdResourceSettingsSchema,
  type AkuityArgocdV1ArgoCdResourceSettings,
} from "./akuity-argocd-v1-argo-cd-resource-settings.js";
import {
  akuityArgocdV1ArgoCdStatusBadgeConfigSchema,
  type AkuityArgocdV1ArgoCdStatusBadgeConfig,
} from "./akuity-argocd-v1-argo-cd-status-badge-config.js";
import {
  akuityArgocdV1ArgoCdWebTerminalConfigSchema,
  type AkuityArgocdV1ArgoCdWebTerminalConfig,
} from "./akuity-argocd-v1-argo-cd-web-terminal-config.js";

export type AkuityArgocdV1ArgoCdConfigMap = {
  adminEnabled?: boolean;
  allowAnonymousUser?: boolean;
  banner?: AkuityArgocdV1ArgoCdBannerConfig;
  chat?: AkuityArgocdV1ArgoCdAlertConfig;
  deepLinks?: AkuityArgocdV1ArgoCdDeepLinks;
  dexConfig?: string;
  googleAnalytics?: AkuityArgocdV1ArgoCdGoogleAnalyticsConfig;
  helmSettings?: AkuityArgocdV1ArgoCdHelmSettings;
  instanceLabelKey?: string;
  kustomizeSettings?: AkuityArgocdV1ArgoCdKustomizeSettings;
  logsRbacEnabled?: boolean;
  oidcConfig?: string;
  resourceSettings?: AkuityArgocdV1ArgoCdResourceSettings;
  statusBadge?: AkuityArgocdV1ArgoCdStatusBadgeConfig;
  usersSessionDuration?: string;
  webTerminal?: AkuityArgocdV1ArgoCdWebTerminalConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ArgoCdConfigMapSchema: Schema<AkuityArgocdV1ArgoCdConfigMap> =
  s.object<AkuityArgocdV1ArgoCdConfigMap>(
    {
      adminEnabled: s.optional(s.boolean()),
      allowAnonymousUser: s.optional(s.boolean()),
      banner: s.optional(s.lazy(() => akuityArgocdV1ArgoCdBannerConfigSchema)),
      chat: s.optional(s.lazy(() => akuityArgocdV1ArgoCdAlertConfigSchema)),
      deepLinks: s.optional(s.lazy(() => akuityArgocdV1ArgoCdDeepLinksSchema)),
      dexConfig: s.optional(s.string()),
      googleAnalytics: s.optional(s.lazy(() => akuityArgocdV1ArgoCdGoogleAnalyticsConfigSchema)),
      helmSettings: s.optional(s.lazy(() => akuityArgocdV1ArgoCdHelmSettingsSchema)),
      instanceLabelKey: s.optional(s.string()),
      kustomizeSettings: s.optional(s.lazy(() => akuityArgocdV1ArgoCdKustomizeSettingsSchema)),
      logsRbacEnabled: s.optional(s.boolean()),
      oidcConfig: s.optional(s.string()),
      resourceSettings: s.optional(s.lazy(() => akuityArgocdV1ArgoCdResourceSettingsSchema)),
      statusBadge: s.optional(s.lazy(() => akuityArgocdV1ArgoCdStatusBadgeConfigSchema)),
      usersSessionDuration: s.optional(s.string()),
      webTerminal: s.optional(s.lazy(() => akuityArgocdV1ArgoCdWebTerminalConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
