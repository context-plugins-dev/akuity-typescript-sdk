import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceClusterInfoResponse = {
  hasApplications?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceClusterInfoResponseSchema: Schema<AkuityArgocdV1GetInstanceClusterInfoResponse> =
  s.object<AkuityArgocdV1GetInstanceClusterInfoResponse>(
    {
      hasApplications: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
