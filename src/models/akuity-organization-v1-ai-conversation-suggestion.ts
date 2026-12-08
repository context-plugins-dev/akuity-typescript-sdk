import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AiConversationSuggestion = {
  description?: string;
  prompt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiConversationSuggestionSchema: Schema<AkuityOrganizationV1AiConversationSuggestion> =
  s.object<AkuityOrganizationV1AiConversationSuggestion>(
    {
      description: s.optional(s.string()),
      prompt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
