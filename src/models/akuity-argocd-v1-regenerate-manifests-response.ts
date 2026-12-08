import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1RegenerateManifestsResponse = {
  skippedClusters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RegenerateManifestsResponseSchema: Schema<AkuityArgocdV1RegenerateManifestsResponse> =
  s.object<AkuityArgocdV1RegenerateManifestsResponse>(
    {
      skippedClusters: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
