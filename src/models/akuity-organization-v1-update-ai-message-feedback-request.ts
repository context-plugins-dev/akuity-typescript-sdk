import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateAiMessageFeedbackRequest = {
  conversationId?: string;
  instanceId?: string;
  isUseful?: boolean;
  kargoInstanceId?: string;
  messageId?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateAiMessageFeedbackRequestSchema: Schema<AkuityOrganizationV1UpdateAiMessageFeedbackRequest> =
  s.object<AkuityOrganizationV1UpdateAiMessageFeedbackRequest>(
    {
      conversationId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      isUseful: s.optional(s.boolean()),
      kargoInstanceId: s.optional(s.string()),
      messageId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
