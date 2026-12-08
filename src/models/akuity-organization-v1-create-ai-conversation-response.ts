import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiConversationSchema,
  type AkuityOrganizationV1AiConversation,
} from "./akuity-organization-v1-ai-conversation.js";

export type AkuityOrganizationV1CreateAiConversationResponse = {
  conversation?: AkuityOrganizationV1AiConversation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateAiConversationResponseSchema: Schema<AkuityOrganizationV1CreateAiConversationResponse> =
  s.object<AkuityOrganizationV1CreateAiConversationResponse>(
    {
      conversation: s.optional(s.lazy(() => akuityOrganizationV1AiConversationSchema)),
    },
    { additionalProperties: s.json() },
  );
