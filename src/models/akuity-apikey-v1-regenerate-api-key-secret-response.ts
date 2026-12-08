import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityApikeyV1ApiKeySchema, type AkuityApikeyV1ApiKey } from "./akuity-apikey-v1-api-key.js";

export type AkuityApikeyV1RegenerateApiKeySecretResponse = {
  apiKey?: AkuityApikeyV1ApiKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityApikeyV1RegenerateApiKeySecretResponseSchema: Schema<AkuityApikeyV1RegenerateApiKeySecretResponse> =
  s.object<AkuityApikeyV1RegenerateApiKeySecretResponse>(
    {
      apiKey: s.optional(s.lazy(() => akuityApikeyV1ApiKeySchema)),
    },
    { additionalProperties: s.json() },
  );
