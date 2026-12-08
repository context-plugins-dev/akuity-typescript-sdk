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

export type AkuityOrganizationV1CreateAiMessageRequest = {
  content?: string;
  contexts?: AkuityOrganizationV1AiMessageContext[];
  conversationId?: string;
  instanceId?: string;
  kargoInstanceId?: string;
  organizationId?: string;
  runbooks?: AkuityOrganizationV1AiMessageRunbook[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CreateAiMessageRequestSchema: Schema<AkuityOrganizationV1CreateAiMessageRequest> =
  s.object<AkuityOrganizationV1CreateAiMessageRequest>(
    {
      content: s.optional(s.string()),
      contexts: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageContextSchema))),
      conversationId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      runbooks: s.optional(s.array(s.lazy(() => akuityOrganizationV1AiMessageRunbookSchema))),
    },
    { additionalProperties: s.json() },
  );
