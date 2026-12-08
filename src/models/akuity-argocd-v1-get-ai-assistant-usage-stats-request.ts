import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetAiAssistantUsageStatsRequest = {
  instanceId?: string[];
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetAiAssistantUsageStatsRequestSchema: Schema<AkuityArgocdV1GetAiAssistantUsageStatsRequest> =
  s.object<AkuityArgocdV1GetAiAssistantUsageStatsRequest>(
    {
      instanceId: s.optional(s.array(s.string())),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
