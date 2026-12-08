import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ChartDependencySchema,
  type AkuityArgocdV1ChartDependency,
} from "./akuity-argocd-v1-chart-dependency.js";

export type AkuityArgocdV1AddonMarketplaceInstallFilter = {
  addonName?: string;
  chartDepOrRelation?: boolean;
  dependency?: AkuityArgocdV1ChartDependency[];
  id?: string;
  repoUrl?: string;
  revision?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonMarketplaceInstallFilterSchema: Schema<AkuityArgocdV1AddonMarketplaceInstallFilter> =
  s.object<AkuityArgocdV1AddonMarketplaceInstallFilter>(
    {
      addonName: s.optional(s.string()),
      chartDepOrRelation: s.optional(s.boolean()),
      dependency: s.optional(s.array(s.lazy(() => akuityArgocdV1ChartDependencySchema))),
      id: s.optional(s.string()),
      repoUrl: s.optional(s.string()),
      revision: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
