import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateAiConversationFeedbackRequest = {
  conversationId?: string;
  feedback?: string;
  instanceId?: string;
  kargoInstanceId?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateAiConversationFeedbackRequestSchema: Schema<AkuityOrganizationV1UpdateAiConversationFeedbackRequest> =
  s.object<AkuityOrganizationV1UpdateAiConversationFeedbackRequest>(
    {
      conversationId: s.optional(s.string()),
      feedback: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
