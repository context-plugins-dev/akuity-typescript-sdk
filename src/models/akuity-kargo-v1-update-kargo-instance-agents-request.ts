import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentCustomizationSchema,
  type AkuityKargoV1KargoAgentCustomization,
} from "./akuity-kargo-v1-kargo-agent-customization.js";

export type AkuityKargoV1UpdateKargoInstanceAgentsRequest = {
  agentCustomizations?: AkuityKargoV1KargoAgentCustomization;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1UpdateKargoInstanceAgentsRequestSchema: Schema<AkuityKargoV1UpdateKargoInstanceAgentsRequest> =
  s.object<AkuityKargoV1UpdateKargoInstanceAgentsRequest>(
    {
      agentCustomizations: s.optional(s.lazy(() => akuityKargoV1KargoAgentCustomizationSchema)),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
