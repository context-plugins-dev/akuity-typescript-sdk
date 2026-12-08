import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiConversationStepStatusSchema,
  type AkuityOrganizationV1AiConversationStepStatus,
} from "./akuity-organization-v1-ai-conversation-step-status.js";

export type AkuityOrganizationV1AiConversationStep = {
  endTime?: Date;
  functionArguments?: string;
  functionName?: string;
  id?: string;
  name?: string;
  parentMessageId?: string;
  startTime?: Date;
  status?: AkuityOrganizationV1AiConversationStepStatus;
  summary?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiConversationStepSchema: Schema<AkuityOrganizationV1AiConversationStep> =
  s.object<AkuityOrganizationV1AiConversationStep>(
    {
      endTime: s.optional(s.dateTime()),
      functionArguments: s.optional(s.string()),
      functionName: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      parentMessageId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => akuityOrganizationV1AiConversationStepStatusSchema)),
      summary: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
