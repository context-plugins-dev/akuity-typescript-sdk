import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1HelmValues = {
  yamlPaths?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1HelmValuesSchema: Schema<AkuityArgocdV1HelmValues> =
  s.object<AkuityArgocdV1HelmValues>(
    {
      yamlPaths: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
