import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallConfigSchema,
  type AkuityArgocdV1AddonMarketplaceInstallConfig,
} from "./akuity-argocd-v1-addon-marketplace-install-config.js";
import {
  akuityArgocdV1AddonMarketplaceStatusSchema,
  type AkuityArgocdV1AddonMarketplaceStatus,
} from "./akuity-argocd-v1-addon-marketplace-status.js";

export type AkuityArgocdV1AddonMarketplaceInstall = {
  addonFound?: boolean;
  checksumMatched?: boolean;
  config?: AkuityArgocdV1AddonMarketplaceInstallConfig;
  deleteTime?: Date;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  statusInfo?: AkuityArgocdV1AddonMarketplaceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonMarketplaceInstallSchema: Schema<AkuityArgocdV1AddonMarketplaceInstall> =
  s.object<AkuityArgocdV1AddonMarketplaceInstall>(
    {
      addonFound: s.optional(s.boolean()),
      checksumMatched: s.optional(s.boolean()),
      config: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallConfigSchema)),
      deleteTime: s.optional(s.dateTime()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      statusInfo: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
