import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityAuthV1GetOidcProviderDetailsResponse = {
  authorizationEndpoint?: string;
  issuer?: string;
  jwksUri?: string;
  tokenEndpoint?: string;
  userinfoEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityAuthV1GetOidcProviderDetailsResponseSchema: Schema<AkuityAuthV1GetOidcProviderDetailsResponse> =
  s.object<AkuityAuthV1GetOidcProviderDetailsResponse>(
    {
      authorizationEndpoint: s.optional(s.string()),
      issuer: s.optional(s.string()),
      jwksUri: s.optional(s.string()),
      tokenEndpoint: s.optional(s.string()),
      userinfoEndpoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
