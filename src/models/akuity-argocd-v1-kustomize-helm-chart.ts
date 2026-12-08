import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1KustomizeHelmChart = {
  name?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1KustomizeHelmChartSchema: Schema<AkuityArgocdV1KustomizeHelmChart> =
  s.object<AkuityArgocdV1KustomizeHelmChart>(
    {
      name: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
