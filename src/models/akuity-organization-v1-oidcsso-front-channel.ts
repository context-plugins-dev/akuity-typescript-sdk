import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1OidcssoFrontChannel = {
  authorizationEndpoint?: string;
  issuer?: string;
  jwksUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OidcssoFrontChannelSchema: Schema<AkuityOrganizationV1OidcssoFrontChannel> =
  s.object<AkuityOrganizationV1OidcssoFrontChannel>(
    {
      authorizationEndpoint: s.optional(s.string()),
      issuer: s.optional(s.string()),
      jwksUri: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
