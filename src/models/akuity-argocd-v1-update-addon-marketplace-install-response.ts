import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallSchema,
  type AkuityArgocdV1AddonMarketplaceInstall,
} from "./akuity-argocd-v1-addon-marketplace-install.js";

export type AkuityArgocdV1UpdateAddonMarketplaceInstallResponse = {
  addonInstall?: AkuityArgocdV1AddonMarketplaceInstall;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateAddonMarketplaceInstallResponseSchema: Schema<AkuityArgocdV1UpdateAddonMarketplaceInstallResponse> =
  s.object<AkuityArgocdV1UpdateAddonMarketplaceInstallResponse>(
    {
      addonInstall: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallSchema)),
    },
    { additionalProperties: s.json() },
  );
