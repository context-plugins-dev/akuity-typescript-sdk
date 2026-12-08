import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentDataSchema,
  type AkuityKargoV1KargoAgentData,
} from "./akuity-kargo-v1-kargo-agent-data.js";

export type AkuityKargoV1CreateKargoInstanceAgentRequest = {
  data?: AkuityKargoV1KargoAgentData;
  description?: string;
  instanceId?: string;
  name?: string;
  namespace?: string;
  organizationId?: string;
  upsert?: boolean;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1CreateKargoInstanceAgentRequestSchema: Schema<AkuityKargoV1CreateKargoInstanceAgentRequest> =
  s.object<AkuityKargoV1CreateKargoInstanceAgentRequest>(
    {
      data: s.optional(s.lazy(() => akuityKargoV1KargoAgentDataSchema)),
      description: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      name: s.optional(s.string()),
      namespace: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      upsert: s.optional(s.boolean()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
