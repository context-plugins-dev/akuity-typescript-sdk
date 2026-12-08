import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1Repository = {
  project?: string;
  repo?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RepositorySchema: Schema<AkuityArgocdV1Repository> =
  s.object<AkuityArgocdV1Repository>(
    {
      project: s.optional(s.string()),
      repo: s.optional(s.string()),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
