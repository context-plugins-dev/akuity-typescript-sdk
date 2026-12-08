import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1UpdateInstanceClustersResponse = {
  skippedClusters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceClustersResponseSchema: Schema<AkuityArgocdV1UpdateInstanceClustersResponse> =
  s.object<AkuityArgocdV1UpdateInstanceClustersResponse>(
    {
      skippedClusters: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
