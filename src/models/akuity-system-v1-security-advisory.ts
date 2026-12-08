import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1SecurityAdvisory = {
  cveId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1SecurityAdvisorySchema: Schema<AkuitySystemV1SecurityAdvisory> =
  s.object<AkuitySystemV1SecurityAdvisory>(
    {
      cveId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
