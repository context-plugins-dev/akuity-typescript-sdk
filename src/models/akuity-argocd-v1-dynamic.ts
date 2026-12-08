import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1Dynamic = {
  args?: string[];
  command?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1DynamicSchema: Schema<AkuityArgocdV1Dynamic> = s.object<AkuityArgocdV1Dynamic>(
  {
    args: s.optional(s.array(s.string())),
    command: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
