import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ChartDependency = {
  name?: string;
  repository?: string;
  repositoryName?: string;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ChartDependencySchema: Schema<AkuityArgocdV1ChartDependency> =
  s.object<AkuityArgocdV1ChartDependency>(
    {
      name: s.optional(s.string()),
      repository: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
