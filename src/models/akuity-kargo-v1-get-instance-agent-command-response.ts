import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1GetInstanceAgentCommandResponse = {
  command?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetInstanceAgentCommandResponseSchema: Schema<AkuityKargoV1GetInstanceAgentCommandResponse> =
  s.object<AkuityKargoV1GetInstanceAgentCommandResponse>(
    {
      command: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
