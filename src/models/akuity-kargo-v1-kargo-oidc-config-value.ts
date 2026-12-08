import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1KargoOidcConfigValue = {
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoOidcConfigValueSchema: Schema<AkuityKargoV1KargoOidcConfigValue> =
  s.object<AkuityKargoV1KargoOidcConfigValue>(
    {
      value: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
