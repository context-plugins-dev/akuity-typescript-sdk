import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1SourceUpdateResult = {
  attempts?: number;
  cancelled?: boolean;
  changes?: Record<string, unknown>;
  commitSha?: string;
  completedTimestamp?: Date;
  error?: string;
  initiator?: string;
  startTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SourceUpdateResultSchema: Schema<AkuityArgocdV1SourceUpdateResult> =
  s.object<AkuityArgocdV1SourceUpdateResult>(
    {
      attempts: s.optional(s.int()),
      cancelled: s.optional(s.boolean()),
      changes: s.optional(s.record(s.string(), s.unknown())),
      commitSha: s.optional(s.string()),
      completedTimestamp: s.optional(s.dateTime()),
      error: s.optional(s.string()),
      initiator: s.optional(s.string()),
      startTimestamp: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
