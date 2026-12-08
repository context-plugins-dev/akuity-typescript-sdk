import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentSchema,
  type AkuityKargoV1KargoAgent,
} from "./akuity-kargo-v1-kargo-agent.js";

export type AkuityKargoV1CreateKargoInstanceAgentResponse = {
  agent?: AkuityKargoV1KargoAgent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1CreateKargoInstanceAgentResponseSchema: Schema<AkuityKargoV1CreateKargoInstanceAgentResponse> =
  s.object<AkuityKargoV1CreateKargoInstanceAgentResponse>(
    {
      agent: s.optional(s.lazy(() => akuityKargoV1KargoAgentSchema)),
    },
    { additionalProperties: s.json() },
  );
