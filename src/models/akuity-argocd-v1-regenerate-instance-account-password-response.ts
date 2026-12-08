import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1RegenerateInstanceAccountPasswordResponse = {
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RegenerateInstanceAccountPasswordResponseSchema: Schema<AkuityArgocdV1RegenerateInstanceAccountPasswordResponse> =
  s.object<AkuityArgocdV1RegenerateInstanceAccountPasswordResponse>(
    {
      password: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
