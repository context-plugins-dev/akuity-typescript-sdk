import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AppDeletionOptions = {
  nonCascade?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppDeletionOptionsSchema: Schema<AkuityArgocdV1AppDeletionOptions> =
  s.object<AkuityArgocdV1AppDeletionOptions>(
    {
      nonCascade: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
