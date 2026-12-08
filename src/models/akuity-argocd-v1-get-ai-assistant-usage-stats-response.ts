import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetAiAssistantUsageStatsResponse = {
  resolvedConversations?: number;
  totalConversations?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetAiAssistantUsageStatsResponseSchema: Schema<AkuityArgocdV1GetAiAssistantUsageStatsResponse> =
  s.object<AkuityArgocdV1GetAiAssistantUsageStatsResponse>(
    {
      resolvedConversations: s.optional(s.int()),
      totalConversations: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
