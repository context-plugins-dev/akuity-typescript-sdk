import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityApikeyV1RegenerateApiKeySecretRequest = {
  expiry?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityApikeyV1RegenerateApiKeySecretRequestSchema: Schema<AkuityApikeyV1RegenerateApiKeySecretRequest> =
  s.object<AkuityApikeyV1RegenerateApiKeySecretRequest>(
    {
      expiry: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
