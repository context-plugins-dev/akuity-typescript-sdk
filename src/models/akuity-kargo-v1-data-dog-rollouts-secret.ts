import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1DataDogRolloutsSecret = {
  address?: string;
  apiKey?: string;
  appKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1DataDogRolloutsSecretSchema: Schema<AkuityKargoV1DataDogRolloutsSecret> =
  s.object<AkuityKargoV1DataDogRolloutsSecret>(
    {
      address: s.optional(s.string()),
      apiKey: s.optional(s.string()),
      appKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
