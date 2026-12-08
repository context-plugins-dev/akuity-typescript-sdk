import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiConversationSuggestionSchema,
  type AkuityOrganizationV1AiConversationSuggestion,
} from "./akuity-organization-v1-ai-conversation-suggestion.js";

export type AkuityOrganizationV1ListAiConversationSuggestionsResponse = {
  suggestions?: AkuityOrganizationV1AiConversationSuggestion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAiConversationSuggestionsResponseSchema: Schema<AkuityOrganizationV1ListAiConversationSuggestionsResponse> =
  s.object<AkuityOrganizationV1ListAiConversationSuggestionsResponse>(
    {
      suggestions: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiConversationSuggestionSchema))),
    },
    { additionalProperties: s.json() },
  );
