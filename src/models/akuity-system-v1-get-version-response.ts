import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1GetVersionResponse = {
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetVersionResponseSchema: Schema<AkuitySystemV1GetVersionResponse> =
  s.object<AkuitySystemV1GetVersionResponse>(
    {
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
