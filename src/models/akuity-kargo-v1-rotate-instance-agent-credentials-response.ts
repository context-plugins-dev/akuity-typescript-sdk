import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1RotateInstanceAgentCredentialsResponse = {
  skippedAgents?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1RotateInstanceAgentCredentialsResponseSchema: Schema<AkuityKargoV1RotateInstanceAgentCredentialsResponse> =
  s.object<AkuityKargoV1RotateInstanceAgentCredentialsResponse>(
    {
      skippedAgents: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
