import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1GetAgentVersionResponse = {
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetAgentVersionResponseSchema: Schema<AkuitySystemV1GetAgentVersionResponse> =
  s.object<AkuitySystemV1GetAgentVersionResponse>(
    {
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
