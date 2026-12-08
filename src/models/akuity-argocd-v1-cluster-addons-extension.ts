import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClusterAddonsExtension = {
  allowedGroups?: string[];
  allowedUsernames?: string[];
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterAddonsExtensionSchema: Schema<AkuityArgocdV1ClusterAddonsExtension> =
  s.object<AkuityArgocdV1ClusterAddonsExtension>(
    {
      allowedGroups: s.optional(s.array(s.string())),
      allowedUsernames: s.optional(s.array(s.string())),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
