import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1SyncOperationStat = {
  averageMap?: Record<string, number>;
  countMap?: Record<string, number>;
  intervalStart?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SyncOperationStatSchema: Schema<AkuityArgocdV1SyncOperationStat> =
  s.object<AkuityArgocdV1SyncOperationStat>(
    {
      averageMap: s.optional(s.record(s.string(), s.float64())),
      countMap: s.optional(s.record(s.string(), s.int())),
      intervalStart: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
