import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1ListArgoCdImageUpadterVersionsResponse = {
  versions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ListArgoCdImageUpadterVersionsResponseSchema: Schema<AkuitySystemV1ListArgoCdImageUpadterVersionsResponse> =
  s.object<AkuitySystemV1ListArgoCdImageUpadterVersionsResponse>(
    {
      versions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
