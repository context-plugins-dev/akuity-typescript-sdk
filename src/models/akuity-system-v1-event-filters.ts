import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1EventFilters = {
  supportedFilters?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1EventFiltersSchema: Schema<AkuitySystemV1EventFilters> =
  s.object<AkuitySystemV1EventFilters>(
    {
      supportedFilters: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
