import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallSchema,
  type AkuityArgocdV1AddonMarketplaceInstall,
} from "./akuity-argocd-v1-addon-marketplace-install.js";

export type AkuityArgocdV1ListAddonMarketplaceInstallsResponse = {
  addonInstalls?: AkuityArgocdV1AddonMarketplaceInstall[];
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListAddonMarketplaceInstallsResponseSchema: Schema<AkuityArgocdV1ListAddonMarketplaceInstallsResponse> =
  s.object<AkuityArgocdV1ListAddonMarketplaceInstallsResponse>(
    {
      addonInstalls: s.optional(s.array(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallSchema))),
      totalCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
