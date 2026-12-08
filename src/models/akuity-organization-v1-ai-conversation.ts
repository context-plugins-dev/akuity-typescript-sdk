import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiMessageContextSchema,
  type AkuityOrganizationV1AiMessageContext,
} from "./akuity-organization-v1-ai-message-context.js";
import {
  akuityOrganizationV1AiMessageRunbookSchema,
  type AkuityOrganizationV1AiMessageRunbook,
} from "./akuity-organization-v1-ai-message-runbook.js";
import {
  akuityOrganizationV1AiMessageSchema,
  type AkuityOrganizationV1AiMessage,
} from "./akuity-organization-v1-ai-message.js";
import {
  akuityOrganizationV1IncidentSchema,
  type AkuityOrganizationV1Incident,
} from "./akuity-organization-v1-incident.js";
import {
  akuityOrganizationV1PromotionAnalysisSchema,
  type AkuityOrganizationV1PromotionAnalysis,
} from "./akuity-organization-v1-promotion-analysis.js";
import {
  akuityOrganizationV1ScheduledTaskSchema,
  type AkuityOrganizationV1ScheduledTask,
} from "./akuity-organization-v1-scheduled-task.js";
import {
  akuityOrganizationV1SlackInfoSchema,
  type AkuityOrganizationV1SlackInfo,
} from "./akuity-organization-v1-slack-info.js";

export type AkuityOrganizationV1AiConversation = {
  contexts?: AkuityOrganizationV1AiMessageContext[];
  createTime?: Date;
  feedbacks?: string[];
  hasUserInteractions?: boolean;
  id?: string;
  incident?: AkuityOrganizationV1Incident;
  instanceId?: string;
  kargoInstanceId?: string;
  lastUpdateTime?: Date;
  messages?: AkuityOrganizationV1AiMessage[];
  ownedByMe?: boolean;
  processing?: boolean;
  processingError?: string;
  processingErrorIsFatal?: boolean;
  promotionAnalysis?: AkuityOrganizationV1PromotionAnalysis;
  public?: boolean;
  runbooks?: AkuityOrganizationV1AiMessageRunbook[];
  scheduledTask?: AkuityOrganizationV1ScheduledTask;
  slackInfo?: AkuityOrganizationV1SlackInfo;
  suspended?: boolean;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiConversationSchema: Schema<AkuityOrganizationV1AiConversation> =
  s.object<AkuityOrganizationV1AiConversation>(
    {
      contexts: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageContextSchema))),
      createTime: s.optional(s.dateTime()),
      feedbacks: s.optional(s.array(s.string())),
      hasUserInteractions: s.optional(s.boolean()),
      id: s.optional(s.string()),
      incident: s.optional(s.lazy(() => akuityOrganizationV1IncidentSchema)),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      lastUpdateTime: s.optional(s.dateTime()),
      messages: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageSchema))),
      ownedByMe: s.optional(s.boolean()),
      processing: s.optional(s.boolean()),
      processingError: s.optional(s.string()),
      processingErrorIsFatal: s.optional(s.boolean()),
      promotionAnalysis: s.optional(s.lazy(() => akuityOrganizationV1PromotionAnalysisSchema)),
      public: s.optional(s.boolean()),
      runbooks: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageRunbookSchema))),
      scheduledTask: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskSchema)),
      slackInfo: s.optional(s.lazy(() => akuityOrganizationV1SlackInfoSchema)),
      suspended: s.optional(s.boolean()),
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
