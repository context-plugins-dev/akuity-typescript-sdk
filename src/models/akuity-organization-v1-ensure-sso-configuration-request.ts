import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AzureAdssoOptionsSchema,
  type AkuityOrganizationV1AzureAdssoOptions,
} from "./akuity-organization-v1-azure-adsso-options.js";
import {
  akuityOrganizationV1GoogleWorkspaceSsoOptionsSchema,
  type AkuityOrganizationV1GoogleWorkspaceSsoOptions,
} from "./akuity-organization-v1-google-workspace-sso-options.js";
import {
  akuityOrganizationV1OidcssoOptionsSchema,
  type AkuityOrganizationV1OidcssoOptions,
} from "./akuity-organization-v1-oidcsso-options.js";
import {
  akuityOrganizationV1OktaSsoOptionsSchema,
  type AkuityOrganizationV1OktaSsoOptions,
} from "./akuity-organization-v1-okta-sso-options.js";
import {
  akuityOrganizationV1SamlssoOptionsSchema,
  type AkuityOrganizationV1SamlssoOptions,
} from "./akuity-organization-v1-samlsso-options.js";

export type AkuityOrganizationV1EnsureSsoConfigurationRequest = {
  autoAddMember?: boolean;
  azureAd?: AkuityOrganizationV1AzureAdssoOptions;
  enforceSso?: boolean;
  googleWorkspace?: AkuityOrganizationV1GoogleWorkspaceSsoOptions;
  groupClaims?: string[];
  id?: string;
  oidc?: AkuityOrganizationV1OidcssoOptions;
  okta?: AkuityOrganizationV1OktaSsoOptions;
  saml?: AkuityOrganizationV1SamlssoOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1EnsureSsoConfigurationRequestSchema: Schema<AkuityOrganizationV1EnsureSsoConfigurationRequest> =
  s.object<AkuityOrganizationV1EnsureSsoConfigurationRequest>(
    {
      autoAddMember: s.optional(s.boolean()),
      azureAd: s.optional(s.lazy(() => akuityOrganizationV1AzureAdssoOptionsSchema)),
      enforceSso: s.optional(s.boolean()),
      googleWorkspace: s.optional(s.lazy(() => akuityOrganizationV1GoogleWorkspaceSsoOptionsSchema)),
      groupClaims: s.optional(s.array(s.string())),
      id: s.optional(s.string()),
      oidc: s.optional(s.lazy(() => akuityOrganizationV1OidcssoOptionsSchema)),
      okta: s.optional(s.lazy(() => akuityOrganizationV1OktaSsoOptionsSchema)),
      saml: s.optional(s.lazy(() => akuityOrganizationV1SamlssoOptionsSchema)),
    },
    { additionalProperties: s.json() },
  );
