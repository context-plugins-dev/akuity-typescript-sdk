import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceInstallFilterSchema,
  type AkuityArgocdV1AddonMarketplaceInstallFilter,
} from "./akuity-argocd-v1-addon-marketplace-install-filter.js";

export type AkuityArgocdV1ListAddonMarketplaceInstallsRequest = {
  filter?: AkuityArgocdV1AddonMarketplaceInstallFilter;
  instanceId?: string;
  limit?: number;
  offset?: number;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListAddonMarketplaceInstallsRequestSchema: Schema<AkuityArgocdV1ListAddonMarketplaceInstallsRequest> =
  s.object<AkuityArgocdV1ListAddonMarketplaceInstallsRequest>(
    {
      filter: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceInstallFilterSchema)),
      instanceId: s.optional(s.string()),
      limit: s.optional(s.int()),
      offset: s.optional(s.int()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
