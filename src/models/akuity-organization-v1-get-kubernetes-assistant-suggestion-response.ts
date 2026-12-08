import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AssistantMessageSchema,
  type AkuityOrganizationV1AssistantMessage,
} from "./akuity-organization-v1-assistant-message.js";

export type AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse = {
  messages?: AkuityOrganizationV1AssistantMessage[];
  state?: string;
  suggestedQuestions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesAssistantSuggestionResponseSchema: Schema<AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse> =
  s.object<AkuityOrganizationV1GetKubernetesAssistantSuggestionResponse>(
    {
      messages: s.optional(s.array(s.lazy(() => akuityOrganizationV1AssistantMessageSchema))),
      state: s.optional(s.string()),
      suggestedQuestions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
