import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AzureAdssoOptions = {
  azureAdDomain?: string;
  clientId?: string;
  clientSecret?: string;
  domainAlias?: string;
  domainAliases?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AzureAdssoOptionsSchema: Schema<AkuityOrganizationV1AzureAdssoOptions> =
  s.object<AkuityOrganizationV1AzureAdssoOptions>(
    {
      azureAdDomain: s.optional(s.string()),
      clientId: s.optional(s.string()),
      clientSecret: s.optional(s.string()),
      domainAlias: s.optional(s.string()),
      domainAliases: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
