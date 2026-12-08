import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1OidcssoBackChannelSchema,
  type AkuityOrganizationV1OidcssoBackChannel,
} from "./akuity-organization-v1-oidcsso-back-channel.js";
import {
  akuityOrganizationV1OidcssoFrontChannelSchema,
  type AkuityOrganizationV1OidcssoFrontChannel,
} from "./akuity-organization-v1-oidcsso-front-channel.js";

export type AkuityOrganizationV1OidcssoOptions = {
  back?: AkuityOrganizationV1OidcssoBackChannel;
  clientId?: string;
  discoveryUrl?: string;
  domain?: string;
  domainAliases?: string[];
  front?: AkuityOrganizationV1OidcssoFrontChannel;
  groupsScopeEnabled?: boolean;
  scopes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OidcssoOptionsSchema: Schema<AkuityOrganizationV1OidcssoOptions> =
  s.object<AkuityOrganizationV1OidcssoOptions>(
    {
      back: s.optional(s.lazy(() => akuityOrganizationV1OidcssoBackChannelSchema)),
      clientId: s.optional(s.string()),
      discoveryUrl: s.optional(s.string()),
      domain: s.optional(s.string()),
      domainAliases: s.optional(s.array(s.string())),
      front: s.optional(s.lazy(() => akuityOrganizationV1OidcssoFrontChannelSchema)),
      groupsScopeEnabled: s.optional(s.boolean()),
      scopes: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
