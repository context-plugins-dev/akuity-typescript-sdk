import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1InfluxDbRolloutsSecret = {
  authToken?: string;
  influxdbAddress?: string;
  org?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1InfluxDbRolloutsSecretSchema: Schema<AkuityKargoV1InfluxDbRolloutsSecret> =
  s.object<AkuityKargoV1InfluxDbRolloutsSecret>(
    {
      authToken: s.optional(s.string()),
      influxdbAddress: s.optional(s.string()),
      org: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
