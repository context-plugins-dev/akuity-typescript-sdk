import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiMessageContextSchema,
  type AkuityOrganizationV1AiMessageContext,
} from "./akuity-organization-v1-ai-message-context.js";

export type AkuityOrganizationV1ListAiConversationSuggestionsRequest = {
  contexts?: AkuityOrganizationV1AiMessageContext[];
  conversationId?: string;
  instanceId?: string;
  kargoInstanceId?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAiConversationSuggestionsRequestSchema: Schema<AkuityOrganizationV1ListAiConversationSuggestionsRequest> =
  s.object<AkuityOrganizationV1ListAiConversationSuggestionsRequest>(
    {
      contexts: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageContextSchema))),
      conversationId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
