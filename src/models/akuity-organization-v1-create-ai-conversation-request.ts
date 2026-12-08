import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiMessageContextSchema,
  type AkuityOrganizationV1AiMessageContext,
} from "./akuity-organization-v1-ai-message-context.js";
import {
  akuityOrganizationV1KargoPromotionAnalysisSchema,
  type AkuityOrganizationV1KargoPromotionAnalysis,
} from "./akuity-organization-v1-kargo-promotion-analysis.js";
import {
  akuityOrganizationV1ScheduledTaskSchema,
  type AkuityOrganizationV1ScheduledTask,
} from "./akuity-organization-v1-scheduled-task.js";

export type AkuityOrganizationV1CreateAiConversationRequest = {
  contexts?: AkuityOrganizationV1AiMessageContext[];
  incident?: boolean;
  instanceId?: string;
  kargoInstanceId?: string;
  kargoPromotionAnalysis?: AkuityOrganizationV1KargoPromotionAnalysis;
  organizationId?: string;
  scheduledTask?: AkuityOrganizationV1ScheduledTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateAiConversationRequestSchema: Schema<AkuityOrganizationV1CreateAiConversationRequest> =
  s.object<AkuityOrganizationV1CreateAiConversationRequest>(
    {
      contexts: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageContextSchema))),
      incident: s.optional(s.boolean()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      kargoPromotionAnalysis: s.optional(s.lazy(() => akuityOrganizationV1KargoPromotionAnalysisSchema)),
      organizationId: s.optional(s.string()),
      scheduledTask: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskSchema)),
    },
    { additionalProperties: s.json() },
  );
