import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1SuspendAiConversationRequest = {
  id?: string;
  instanceId?: string;
  kargoInstanceId?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1SuspendAiConversationRequestSchema: Schema<AkuityOrganizationV1SuspendAiConversationRequest> =
  s.object<AkuityOrganizationV1SuspendAiConversationRequest>(
    {
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      kargoInstanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
