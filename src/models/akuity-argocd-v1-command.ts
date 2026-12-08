import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1Command = {
  args?: string[];
  command?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CommandSchema: Schema<AkuityArgocdV1Command> = s.object<AkuityArgocdV1Command>(
  {
    args: s.optional(s.array(s.string())),
    command: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
