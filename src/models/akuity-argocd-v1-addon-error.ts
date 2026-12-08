import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AddonError = {
  error?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonErrorSchema: Schema<AkuityArgocdV1AddonError> =
  s.object<AkuityArgocdV1AddonError>(
    {
      error: s.optional(s.string()),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
