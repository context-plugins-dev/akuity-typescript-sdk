import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1AiConversationStepStatus = {
  AiConversationStepStatusUnspecified: "AI_CONVERSATION_STEP_STATUS_UNSPECIFIED",
  AiConversationStepStatusRunning: "AI_CONVERSATION_STEP_STATUS_RUNNING",
  AiConversationStepStatusFailed: "AI_CONVERSATION_STEP_STATUS_FAILED",
  AiConversationStepStatusSucceeded: "AI_CONVERSATION_STEP_STATUS_SUCCEEDED",
  AiConversationStepStatusPendingApproval: "AI_CONVERSATION_STEP_STATUS_PENDING_APPROVAL",
} as const;
export type AkuityOrganizationV1AiConversationStepStatus =
  | (typeof AkuityOrganizationV1AiConversationStepStatus)[keyof typeof AkuityOrganizationV1AiConversationStepStatus]
  | (string & {});

export const akuityOrganizationV1AiConversationStepStatusSchema: EnumSchema<AkuityOrganizationV1AiConversationStepStatus> =
  s.enumOf<AkuityOrganizationV1AiConversationStepStatus>(AkuityOrganizationV1AiConversationStepStatus);
