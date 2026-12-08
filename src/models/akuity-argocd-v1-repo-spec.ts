import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1RepoSpec = {
  repoUrl?: string;
  revision?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RepoSpecSchema: Schema<AkuityArgocdV1RepoSpec> = s.object<AkuityArgocdV1RepoSpec>(
  {
    repoUrl: s.optional(s.string()),
    revision: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
