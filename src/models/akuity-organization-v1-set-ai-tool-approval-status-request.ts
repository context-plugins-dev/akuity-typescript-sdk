import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiToolApprovalStatusSchema,
  type AkuityOrganizationV1AiToolApprovalStatus,
} from "./akuity-organization-v1-ai-tool-approval-status.js";

export type AkuityOrganizationV1SetAiToolApprovalStatusRequest = {
  conversationId?: string;
  instanceId?: string;
  kargoInstanceId?: string;
  messageId?: string;
  organizationId?: string;
  status?: AkuityOrganizationV1AiToolApprovalStatus;
  toolCallId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1SetAiToolApprovalStatusRequestSchema: Schema<AkuityOrganizationV1SetAiToolApprovalStatusRequest> =
  s.object<AkuityOrganizationV1SetAiToolApprovalStatusRequest>(
    {
      conversationId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      messageId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      status: s.optional(s.lazy(() => akuityOrganizationV1AiToolApprovalStatusSchema)),
      toolCallId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
