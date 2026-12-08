import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1NameConfigSchema,
  type AkuitySystemV1NameConfig,
} from "./akuity-system-v1-name-config.js";

export type AkuitySystemV1GetSettingsResponse = {
  billingEnabled?: boolean;
  capabilities?: string[];
  domainSuffix?: string;
  env?: string;
  instanceSubDomainsEnabled?: boolean;
  maxInvitationEmailPerBatchCount?: string;
  nameConfig?: AkuitySystemV1NameConfig;
  selfHosted?: boolean;
  sentryDsn?: string;
  stripeCustomerPortalUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetSettingsResponseSchema: Schema<AkuitySystemV1GetSettingsResponse> =
  s.object<AkuitySystemV1GetSettingsResponse>(
    {
      billingEnabled: s.optional(s.boolean()),
      capabilities: s.optional(s.array(s.string())),
      domainSuffix: s.optional(s.string()),
      env: s.optional(s.string()),
      instanceSubDomainsEnabled: s.optional(s.boolean()),
      maxInvitationEmailPerBatchCount: s.optional(s.string()),
      nameConfig: s.optional(s.lazy(() => akuitySystemV1NameConfigSchema)),
      selfHosted: s.optional(s.boolean()),
      sentryDsn: s.optional(s.string()),
      stripeCustomerPortalUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
