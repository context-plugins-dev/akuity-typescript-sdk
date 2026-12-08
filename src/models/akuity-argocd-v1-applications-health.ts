import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ApplicationsHealth = {
  degradedCount?: number;
  healthyCount?: number;
  missingCount?: number;
  progressingCount?: number;
  suspendedCount?: number;
  unknownCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ApplicationsHealthSchema: Schema<AkuityArgocdV1ApplicationsHealth> =
  s.object<AkuityArgocdV1ApplicationsHealth>(
    {
      degradedCount: s.optional(s.int()),
      healthyCount: s.optional(s.int()),
      missingCount: s.optional(s.int()),
      progressingCount: s.optional(s.int()),
      suspendedCount: s.optional(s.int()),
      unknownCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
