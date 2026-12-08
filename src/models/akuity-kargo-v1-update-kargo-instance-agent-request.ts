import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentDataSchema,
  type AkuityKargoV1KargoAgentData,
} from "./akuity-kargo-v1-kargo-agent-data.js";

export type AkuityKargoV1UpdateKargoInstanceAgentRequest = {
  data?: AkuityKargoV1KargoAgentData;
  description?: string;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1UpdateKargoInstanceAgentRequestSchema: Schema<AkuityKargoV1UpdateKargoInstanceAgentRequest> =
  s.object<AkuityKargoV1UpdateKargoInstanceAgentRequest>(
    {
      data: s.optional(s.lazy(() => akuityKargoV1KargoAgentDataSchema)),
      description: s.optional(s.string()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
