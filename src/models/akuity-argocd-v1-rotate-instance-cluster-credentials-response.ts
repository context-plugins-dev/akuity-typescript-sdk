import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1RotateInstanceClusterCredentialsResponse = {
  skippedClusters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RotateInstanceClusterCredentialsResponseSchema: Schema<AkuityArgocdV1RotateInstanceClusterCredentialsResponse> =
  s.object<AkuityArgocdV1RotateInstanceClusterCredentialsResponse>(
    {
      skippedClusters: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
