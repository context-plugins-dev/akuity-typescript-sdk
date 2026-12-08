import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ChartDependencySchema,
  type AkuityArgocdV1ChartDependency,
} from "./akuity-argocd-v1-chart-dependency.js";

export type AkuityArgocdV1UpdateAddonMarketplaceInstallRequest = {
  dependencies?: AkuityArgocdV1ChartDependency[];
  force?: boolean;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  refresh?: boolean;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateAddonMarketplaceInstallRequestSchema: Schema<AkuityArgocdV1UpdateAddonMarketplaceInstallRequest> =
  s.object<AkuityArgocdV1UpdateAddonMarketplaceInstallRequest>(
    {
      dependencies: s.optional(s.array(s.lazy(() => akuityArgocdV1ChartDependencySchema))),
      force: s.optional(s.boolean()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      refresh: s.optional(s.boolean()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
