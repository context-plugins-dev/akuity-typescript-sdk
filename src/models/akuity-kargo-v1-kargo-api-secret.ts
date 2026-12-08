import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1KargoApiSecret = {
  adminAccountPasswordHash?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoApiSecretSchema: Schema<AkuityKargoV1KargoApiSecret> =
  s.object<AkuityKargoV1KargoApiSecret>(
    {
      adminAccountPasswordHash: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
