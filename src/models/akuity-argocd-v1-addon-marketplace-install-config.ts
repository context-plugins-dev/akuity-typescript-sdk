import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallOverridesSchema,
  type AkuityArgocdV1AddonMarketplaceInstallOverrides,
} from "./akuity-argocd-v1-addon-marketplace-install-overrides.js";
import {
  akuityArgocdV1HelmChartInstallConfigSchema,
  type AkuityArgocdV1HelmChartInstallConfig,
} from "./akuity-argocd-v1-helm-chart-install-config.js";

export type AkuityArgocdV1AddonMarketplaceInstallConfig = {
  addonName?: string;
  helmChartConfig?: AkuityArgocdV1HelmChartInstallConfig;
  overrides?: AkuityArgocdV1AddonMarketplaceInstallOverrides;
  repoUrl?: string;
  revision?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonMarketplaceInstallConfigSchema: Schema<AkuityArgocdV1AddonMarketplaceInstallConfig> =
  s.object<AkuityArgocdV1AddonMarketplaceInstallConfig>(
    {
      addonName: s.optional(s.string()),
      helmChartConfig: s.optional(s.lazy(() => akuityArgocdV1HelmChartInstallConfigSchema)),
      overrides: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallOverridesSchema)),
      repoUrl: s.optional(s.string()),
      revision: s.optional(s.string()),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
