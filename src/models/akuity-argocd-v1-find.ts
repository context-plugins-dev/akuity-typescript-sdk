import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1Find = {
  args?: string[];
  command?: string[];
  glob?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1FindSchema: Schema<AkuityArgocdV1Find> = s.object<AkuityArgocdV1Find>(
  {
    args: s.optional(s.array(s.string())),
    command: s.optional(s.array(s.string())),
    glob: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
