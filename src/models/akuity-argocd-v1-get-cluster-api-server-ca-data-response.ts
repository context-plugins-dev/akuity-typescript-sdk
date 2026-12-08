import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetClusterApiServerCaDataResponse = {
  data?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetClusterApiServerCaDataResponseSchema: Schema<AkuityArgocdV1GetClusterApiServerCaDataResponse> =
  s.object<AkuityArgocdV1GetClusterApiServerCaDataResponse>(
    {
      data: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
