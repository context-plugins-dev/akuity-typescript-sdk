import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ChartDependencySchema,
  type AkuityArgocdV1ChartDependency,
} from "./akuity-argocd-v1-chart-dependency.js";

export type AkuityArgocdV1HelmChartInstallConfig = {
  dependencies?: AkuityArgocdV1ChartDependency[];
  description?: string;
  name?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1HelmChartInstallConfigSchema: Schema<AkuityArgocdV1HelmChartInstallConfig> =
  s.object<AkuityArgocdV1HelmChartInstallConfig>(
    {
      dependencies: s.optional(s.array(s.lazy(() => akuityArgocdV1ChartDependencySchema))),
      description: s.optional(s.string()),
      name: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
