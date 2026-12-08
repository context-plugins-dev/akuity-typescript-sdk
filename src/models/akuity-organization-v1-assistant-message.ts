import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AssistantToolCallSchema,
  type AkuityOrganizationV1AssistantToolCall,
} from "./akuity-organization-v1-assistant-tool-call.js";

export type AkuityOrganizationV1AssistantMessage = {
  content?: string;
  name?: string;
  role?: string;
  toolCallId?: string;
  toolCalls?: AkuityOrganizationV1AssistantToolCall[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AssistantMessageSchema: Schema<AkuityOrganizationV1AssistantMessage> =
  s.object<AkuityOrganizationV1AssistantMessage>(
    {
      content: s.optional(s.string()),
      name: s.optional(s.string()),
      role: s.optional(s.string()),
      toolCallId: s.optional(s.string()),
      toolCalls: s.optional(s.array(s.lazy(() => akuityOrganizationV1AssistantToolCallSchema))),
    },
    { additionalProperties: s.json() },
  );
