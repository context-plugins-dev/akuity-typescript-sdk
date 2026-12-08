import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1HelmOptions = {
  passCredentials?: boolean;
  releaseNameTemplate?: string;
  skipCrds?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1HelmOptionsSchema: Schema<AkuityArgocdV1HelmOptions> =
  s.object<AkuityArgocdV1HelmOptions>(
    {
      passCredentials: s.optional(s.boolean()),
      releaseNameTemplate: s.optional(s.string()),
      skipCrds: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
