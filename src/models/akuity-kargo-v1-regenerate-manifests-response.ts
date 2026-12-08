import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1RegenerateManifestsResponse = {
  skippedAgents?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1RegenerateManifestsResponseSchema: Schema<AkuityKargoV1RegenerateManifestsResponse> =
  s.object<AkuityKargoV1RegenerateManifestsResponse>(
    {
      skippedAgents: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
