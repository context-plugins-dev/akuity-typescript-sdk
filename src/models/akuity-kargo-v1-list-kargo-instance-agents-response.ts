import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentSchema,
  type AkuityKargoV1KargoAgent,
} from "./akuity-kargo-v1-kargo-agent.js";

export type AkuityKargoV1ListKargoInstanceAgentsResponse = {
  agents?: AkuityKargoV1KargoAgent[];
  totalCount?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1ListKargoInstanceAgentsResponseSchema: Schema<AkuityKargoV1ListKargoInstanceAgentsResponse> =
  s.object<AkuityKargoV1ListKargoInstanceAgentsResponse>(
    {
      agents: s.optional(s.array(s.lazy(() => akuityKargoV1KargoAgentSchema))),
      totalCount: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
