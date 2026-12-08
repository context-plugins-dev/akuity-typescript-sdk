import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ApplicationsSyncStatus = {
  outOfSyncCount?: number;
  syncedCount?: number;
  unknownCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ApplicationsSyncStatusSchema: Schema<AkuityArgocdV1ApplicationsSyncStatus> =
  s.object<AkuityArgocdV1ApplicationsSyncStatus>(
    {
      outOfSyncCount: s.optional(s.int()),
      syncedCount: s.optional(s.int()),
      unknownCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
