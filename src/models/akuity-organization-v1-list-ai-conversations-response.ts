import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiConversationSchema,
  type AkuityOrganizationV1AiConversation,
} from "./akuity-organization-v1-ai-conversation.js";

export type AkuityOrganizationV1ListAiConversationsResponse = {
  conversations?: AkuityOrganizationV1AiConversation[];
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAiConversationsResponseSchema: Schema<AkuityOrganizationV1ListAiConversationsResponse> =
  s.object<AkuityOrganizationV1ListAiConversationsResponse>(
    {
      conversations: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiConversationSchema))),
      count: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
