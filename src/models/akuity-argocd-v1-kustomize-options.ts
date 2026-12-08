import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1KustomizeOptions = {
  namePrefixTemplate?: string;
  nameSuffixTemplate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1KustomizeOptionsSchema: Schema<AkuityArgocdV1KustomizeOptions> =
  s.object<AkuityArgocdV1KustomizeOptions>(
    {
      namePrefixTemplate: s.optional(s.string()),
      nameSuffixTemplate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
