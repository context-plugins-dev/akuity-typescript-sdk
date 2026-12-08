import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AppSyncOptions = {
  autoHeal?: boolean;
  autoSync?: boolean;
  pruneResources?: boolean;
  syncOptionsList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppSyncOptionsSchema: Schema<AkuityArgocdV1AppSyncOptions> =
  s.object<AkuityArgocdV1AppSyncOptions>(
    {
      autoHeal: s.optional(s.boolean()),
      autoSync: s.optional(s.boolean()),
      pruneResources: s.optional(s.boolean()),
      syncOptionsList: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
