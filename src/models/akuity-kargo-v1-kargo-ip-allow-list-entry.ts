import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1KargoIpAllowListEntry = {
  description?: string;
  ip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoIpAllowListEntrySchema: Schema<AkuityKargoV1KargoIpAllowListEntry> =
  s.object<AkuityKargoV1KargoIpAllowListEntry>(
    {
      description: s.optional(s.string()),
      ip: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
