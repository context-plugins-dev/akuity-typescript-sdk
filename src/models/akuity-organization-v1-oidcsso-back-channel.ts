import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1OidcssoBackChannel = {
  authorizationEndpoint?: string;
  clientSecret?: string;
  issuer?: string;
  jwksUri?: string;
  tokenEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OidcssoBackChannelSchema: Schema<AkuityOrganizationV1OidcssoBackChannel> =
  s.object<AkuityOrganizationV1OidcssoBackChannel>(
    {
      authorizationEndpoint: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      issuer: s.optional(s.string()),
      jwksUri: s.optional(s.string()),
      tokenEndpoint: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
