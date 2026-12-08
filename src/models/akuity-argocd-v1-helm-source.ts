import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ChartDependencySchema,
  type AkuityArgocdV1ChartDependency,
} from "./akuity-argocd-v1-chart-dependency.js";

export type AkuityArgocdV1HelmSource = {
  dependencies?: AkuityArgocdV1ChartDependency[];
  values?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1HelmSourceSchema: Schema<AkuityArgocdV1HelmSource> =
  s.object<AkuityArgocdV1HelmSource>(
    {
      dependencies: s.optional(s.array(s.lazy(() => akuityArgocdV1ChartDependencySchema))),
      values: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
