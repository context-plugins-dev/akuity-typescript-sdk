import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiMessageContextSchema,
  type AkuityOrganizationV1AiMessageContext,
} from "./akuity-organization-v1-ai-message-context.js";
import {
  akuityOrganizationV1IncidentConfigSchema,
  type AkuityOrganizationV1IncidentConfig,
} from "./akuity-organization-v1-incident-config.js";
import {
  akuityOrganizationV1ScheduledTaskSchema,
  type AkuityOrganizationV1ScheduledTask,
} from "./akuity-organization-v1-scheduled-task.js";

export type AkuityOrganizationV1UpdateAiConversationRequest = {
  contexts?: AkuityOrganizationV1AiMessageContext[];
  id?: string;
  incident?: AkuityOrganizationV1IncidentConfig;
  instanceId?: string;
  kargoInstanceId?: string;
  organizationId?: string;
  public?: boolean;
  scheduledTask?: AkuityOrganizationV1ScheduledTask;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateAiConversationRequestSchema: Schema<AkuityOrganizationV1UpdateAiConversationRequest> =
  s.object<AkuityOrganizationV1UpdateAiConversationRequest>(
    {
      contexts: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageContextSchema))),
      id: s.optional(s.string()),
      incident: s.optional(s.lazy(() => akuityOrganizationV1IncidentConfigSchema)),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      public: s.optional(s.boolean()),
      scheduledTask: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskSchema)),
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
