import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonMarketplaceStatusSchema,
  type AkuityArgocdV1AddonMarketplaceStatus,
} from "./akuity-argocd-v1-addon-marketplace-status.js";
import {
  akuityArgocdV1AddonSpecSchema,
  type AkuityArgocdV1AddonSpec,
} from "./akuity-argocd-v1-addon-spec.js";
import {
  akuityArgocdV1AddonStatusSchema,
  type AkuityArgocdV1AddonStatus,
} from "./akuity-argocd-v1-addon-status.js";
import {
  akuityArgocdV1StatusOperationSchema,
  type AkuityArgocdV1StatusOperation,
} from "./akuity-argocd-v1-status-operation.js";
import {
  akuityArgocdV1StatusSourceUpdateSchema,
  type AkuityArgocdV1StatusSourceUpdate,
} from "./akuity-argocd-v1-status-source-update.js";

export type AkuityArgocdV1Addon = {
  addonMarketplaceInstallStatusInfo?: AkuityArgocdV1AddonMarketplaceStatus;
  addonMarketplaceInstallsId?: string;
  deleteTime?: Date;
  generation?: number;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  repoId?: string;
  spec?: AkuityArgocdV1AddonSpec;
  status?: AkuityArgocdV1AddonStatus;
  statusOperation?: AkuityArgocdV1StatusOperation;
  statusSourceUpdate?: AkuityArgocdV1StatusSourceUpdate;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonSchema: Schema<AkuityArgocdV1Addon> = s.object<AkuityArgocdV1Addon>(
  {
    addonMarketplaceInstallStatusInfo: s.optional(s.lazy(() => akuityArgocdV1AddonMarketplaceStatusSchema)),
    addonMarketplaceInstallsId: s.optional(s.string()),
    deleteTime: s.optional(s.dateTime()),
    generation: s.optional(s.int()),
    id: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    organizationId: s.optional(s.string()),
    repoId: s.optional(s.string()),
    spec: s.optional(s.lazy(() => akuityArgocdV1AddonSpecSchema)),
    status: s.optional(s.lazy(() => akuityArgocdV1AddonStatusSchema)),
    statusOperation: s.optional(s.lazy(() => akuityArgocdV1StatusOperationSchema)),
    statusSourceUpdate: s.optional(s.lazy(() => akuityArgocdV1StatusSourceUpdateSchema)),
    workspaceId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
