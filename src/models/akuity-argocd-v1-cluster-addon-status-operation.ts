import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClusterAddonStatusOperation = {
  initiator?: string;
  prune?: boolean;
  revision?: string;
  syncOptions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterAddonStatusOperationSchema: Schema<AkuityArgocdV1ClusterAddonStatusOperation> =
  s.object<AkuityArgocdV1ClusterAddonStatusOperation>(
    {
      initiator: s.optional(s.string()),
      prune: s.optional(s.boolean()),
      revision: s.optional(s.string()),
      syncOptions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
