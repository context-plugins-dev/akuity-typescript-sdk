import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1ListAgentVersionsResponse = {
  agentVersions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ListAgentVersionsResponseSchema: Schema<AkuitySystemV1ListAgentVersionsResponse> =
  s.object<AkuitySystemV1ListAgentVersionsResponse>(
    {
      agentVersions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
