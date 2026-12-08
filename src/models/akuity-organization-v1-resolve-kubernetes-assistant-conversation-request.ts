import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest = {
  clusterId?: string;
  instanceId?: string;
  organizationId?: string;
  resolved?: boolean;
  resourceId?: string;
  state?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ResolveKubernetesAssistantConversationRequestSchema: Schema<AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest> =
  s.object<AkuityOrganizationV1ResolveKubernetesAssistantConversationRequest>(
    {
      clusterId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      resolved: s.optional(s.boolean()),
      resourceId: s.optional(s.string()),
      state: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
