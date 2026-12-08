import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1IpAllowListEntry = {
  description?: string;
  ip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1IpAllowListEntrySchema: Schema<AkuityArgocdV1IpAllowListEntry> =
  s.object<AkuityArgocdV1IpAllowListEntry>(
    {
      description: s.optional(s.string()),
      ip: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
