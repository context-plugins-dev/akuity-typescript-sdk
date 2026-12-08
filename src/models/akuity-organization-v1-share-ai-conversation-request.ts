import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ShareAiConversationRequest = {
  id?: string;
  instanceId?: string;
  kargoInstanceId?: string;
  organizationId?: string;
  slackChannelName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ShareAiConversationRequestSchema: Schema<AkuityOrganizationV1ShareAiConversationRequest> =
  s.object<AkuityOrganizationV1ShareAiConversationRequest>(
    {
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      slackChannelName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
