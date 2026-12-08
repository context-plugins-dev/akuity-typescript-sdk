import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1HostAliases = {
  hostnames?: string[];
  ip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1HostAliasesSchema: Schema<AkuityArgocdV1HostAliases> =
  s.object<AkuityArgocdV1HostAliases>(
    {
      hostnames: s.optional(s.array(s.string())),
      ip: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
