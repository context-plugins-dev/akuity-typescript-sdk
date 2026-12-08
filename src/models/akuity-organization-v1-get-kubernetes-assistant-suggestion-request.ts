import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AssistantMessageSchema,
  type AkuityOrganizationV1AssistantMessage,
} from "./akuity-organization-v1-assistant-message.js";
import {
  akuityOrganizationV1ResourceIdSchema,
  type AkuityOrganizationV1ResourceId,
} from "./akuity-organization-v1-resource-id.js";

export type AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest = {
  applicationName?: string;
  applicationNamespace?: string;
  clusterId?: string;
  instanceId?: string;
  messages?: AkuityOrganizationV1AssistantMessage[];
  organizationId?: string;
  question?: string;
  resource?: AkuityOrganizationV1ResourceId;
  resourceId?: string;
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesAssistantSuggestionRequestSchema: Schema<AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest> =
  s.object<AkuityOrganizationV1GetKubernetesAssistantSuggestionRequest>(
    {
      applicationName: s.optional(s.string()),
      applicationNamespace: s.optional(s.string()),
      clusterId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      messages: s.optional(s.array(s.lazy(() => akuityOrganizationV1AssistantMessageSchema))),
      organizationId: s.optional(s.string()),
      question: s.optional(s.string()),
      resource: s.optional(s.lazy(() => akuityOrganizationV1ResourceIdSchema)),
      resourceId: s.optional(s.string()),
      state: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
