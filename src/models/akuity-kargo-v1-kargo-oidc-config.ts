import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoOidcConfigValueSchema,
  type AkuityKargoV1KargoOidcConfigValue,
} from "./akuity-kargo-v1-kargo-oidc-config-value.js";
import {
  akuityKargoV1KargoPredefinedAccountDataSchema,
  type AkuityKargoV1KargoPredefinedAccountData,
} from "./akuity-kargo-v1-kargo-predefined-account-data.js";

export type AkuityKargoV1KargoOidcConfig = {
  additionalScopes?: string[];
  adminAccount?: AkuityKargoV1KargoPredefinedAccountData;
  cliClientId?: string;
  clientId?: string;
  dexConfig?: string;
  dexConfigSecret?: Record<string, AkuityKargoV1KargoOidcConfigValue>;
  dexEnabled?: boolean;
  enabled?: boolean;
  issuerUrl?: string;
  projectCreatorAccount?: AkuityKargoV1KargoPredefinedAccountData;
  userAccount?: AkuityKargoV1KargoPredefinedAccountData;
  viewerAccount?: AkuityKargoV1KargoPredefinedAccountData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoOidcConfigSchema: Schema<AkuityKargoV1KargoOidcConfig> =
  s.object<AkuityKargoV1KargoOidcConfig>(
    {
      additionalScopes: s.optional(s.array(s.string())),
      adminAccount: s.optional(s.lazy(() => akuityKargoV1KargoPredefinedAccountDataSchema)),
      cliClientId: s.optional(s.string()),
      clientId: s.optional(s.string()),
      dexConfig: s.optional(s.string()),
      dexConfigSecret: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityKargoV1KargoOidcConfigValueSchema),
        ),
      ),
      dexEnabled: s.optional(s.boolean()),
      enabled: s.optional(s.boolean()),
      issuerUrl: s.optional(s.string()),
      projectCreatorAccount: s.optional(s.lazy(() => akuityKargoV1KargoPredefinedAccountDataSchema)),
      userAccount: s.optional(s.lazy(() => akuityKargoV1KargoPredefinedAccountDataSchema)),
      viewerAccount: s.optional(s.lazy(() => akuityKargoV1KargoPredefinedAccountDataSchema)),
    },
    { additionalProperties: s.json() },
  );
