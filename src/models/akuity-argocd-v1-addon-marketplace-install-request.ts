import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallConfigSchema,
  type AkuityArgocdV1AddonMarketplaceInstallConfig,
} from "./akuity-argocd-v1-addon-marketplace-install-config.js";

export type AkuityArgocdV1AddonMarketplaceInstallRequest = {
  config?: AkuityArgocdV1AddonMarketplaceInstallConfig;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonMarketplaceInstallRequestSchema: Schema<AkuityArgocdV1AddonMarketplaceInstallRequest> =
  s.object<AkuityArgocdV1AddonMarketplaceInstallRequest>(
    {
      config: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallConfigSchema)),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
