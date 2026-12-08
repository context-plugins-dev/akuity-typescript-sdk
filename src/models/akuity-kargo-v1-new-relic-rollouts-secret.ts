import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1NewRelicRolloutsSecret = {
  accountId?: string;
  baseUrlNerdgraph?: string;
  baseUrlRest?: string;
  personalApiKey?: string;
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1NewRelicRolloutsSecretSchema: Schema<AkuityKargoV1NewRelicRolloutsSecret> =
  s.object<AkuityKargoV1NewRelicRolloutsSecret>(
    {
      accountId: s.optional(s.string()),
      baseUrlNerdgraph: s.optional(s.string()),
      baseUrlRest: s.optional(s.string()),
      personalApiKey: s.optional(s.string()),
      region: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
