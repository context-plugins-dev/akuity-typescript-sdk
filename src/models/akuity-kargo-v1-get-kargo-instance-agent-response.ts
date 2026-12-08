import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentSchema,
  type AkuityKargoV1KargoAgent,
} from "./akuity-kargo-v1-kargo-agent.js";

export type AkuityKargoV1GetKargoInstanceAgentResponse = {
  agent?: AkuityKargoV1KargoAgent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetKargoInstanceAgentResponseSchema: Schema<AkuityKargoV1GetKargoInstanceAgentResponse> =
  s.object<AkuityKargoV1GetKargoInstanceAgentResponse>(
    {
      agent: s.optional(s.lazy(() => akuityKargoV1KargoAgentSchema)),
    },
    { additionalProperties: s.json() },
  );
