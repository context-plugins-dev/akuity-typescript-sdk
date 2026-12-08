import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiConversationStepSchema,
  type AkuityOrganizationV1AiConversationStep,
} from "./akuity-organization-v1-ai-conversation-step.js";
import {
  akuityOrganizationV1AiMessageAdditionalContentSchema,
  type AkuityOrganizationV1AiMessageAdditionalContent,
} from "./akuity-organization-v1-ai-message-additional-content.js";
import {
  akuityOrganizationV1AiSuggestedChangeSchema,
  type AkuityOrganizationV1AiSuggestedChange,
} from "./akuity-organization-v1-ai-suggested-change.js";

export type AkuityOrganizationV1AiMessage = {
  additionalContent?: AkuityOrganizationV1AiMessageAdditionalContent[];
  content?: string;
  createTime?: Date;
  id?: string;
  isScheduledTaskReport?: boolean;
  isUseful?: boolean;
  ownedByMe?: boolean;
  role?: string;
  steps?: AkuityOrganizationV1AiConversationStep[];
  suggestedChanges?: AkuityOrganizationV1AiSuggestedChange[];
  thinkingProcess?: string;
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiMessageSchema: Schema<AkuityOrganizationV1AiMessage> =
  s.object<AkuityOrganizationV1AiMessage>(
    {
      additionalContent: s.optional(
        s.array(s.lazy(() => akuityOrganizationV1AiMessageAdditionalContentSchema)),
      ),
      content: s.optional(s.string()),
      createTime: s.optional(s.dateTime()),
      id: s.optional(s.string()),
      isScheduledTaskReport: s.optional(s.boolean()),
      isUseful: s.optional(s.boolean()),
      ownedByMe: s.optional(s.boolean()),
      role: s.optional(s.string()),
      steps: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiConversationStepSchema))),
      suggestedChanges: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiSuggestedChangeSchema))),
      thinkingProcess: s.optional(s.string()),
      username: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
