import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityKargoV1KargoApiCm = {
  adminAccountEnabled?: boolean;
  adminAccountTokenTtl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoApiCmSchema: Schema<AkuityKargoV1KargoApiCm> =
  s.object<AkuityKargoV1KargoApiCm>(
    {
      adminAccountEnabled: s.optional(s.boolean()),
      adminAccountTokenTtl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
