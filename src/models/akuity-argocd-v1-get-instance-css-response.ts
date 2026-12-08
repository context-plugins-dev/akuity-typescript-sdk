import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1GetInstanceCssResponse = {
  css?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceCssResponseSchema: Schema<AkuityArgocdV1GetInstanceCssResponse> =
  s.object<AkuityArgocdV1GetInstanceCssResponse>(
    {
      css: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
