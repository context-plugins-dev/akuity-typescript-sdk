import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1AkuityIntelligenceSchema,
  type AkuityKargoV1AkuityIntelligence,
} from "./akuity-kargo-v1-akuity-intelligence.js";
import {
  akuityKargoV1GarbageCollectorConfigSchema,
  type AkuityKargoV1GarbageCollectorConfig,
} from "./akuity-kargo-v1-garbage-collector-config.js";
import {
  akuityKargoV1KargoAgentCustomizationSchema,
  type AkuityKargoV1KargoAgentCustomization,
} from "./akuity-kargo-v1-kargo-agent-customization.js";
import {
  akuityKargoV1KargoIpAllowListEntrySchema,
  type AkuityKargoV1KargoIpAllowListEntry,
} from "./akuity-kargo-v1-kargo-ip-allow-list-entry.js";
import {
  akuityTypesSecretsV1SecretsManagementConfigSchema,
  type AkuityTypesSecretsV1SecretsManagementConfig,
} from "./akuity-types-secrets-v1-secrets-management-config.js";

export type AkuityKargoV1KargoInstanceSpec = {
  agentCustomizationDefaults?: AkuityKargoV1KargoAgentCustomization;
  akuityIntelligence?: AkuityKargoV1AkuityIntelligence;
  backendIpAllowListEnabled?: boolean;
  defaultShardAgent?: string;
  gcConfig?: AkuityKargoV1GarbageCollectorConfig;
  globalCredentialsNs?: string[];
  globalServiceAccountNs?: string[];
  ipAllowList?: AkuityKargoV1KargoIpAllowListEntry[];
  promoControllerEnabled?: boolean;
  secrets?: AkuityTypesSecretsV1SecretsManagementConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoInstanceSpecSchema: Schema<AkuityKargoV1KargoInstanceSpec> =
  s.object<AkuityKargoV1KargoInstanceSpec>(
    {
      agentCustomizationDefaults: s.optional(s.lazy(() => akuityKargoV1KargoAgentCustomizationSchema)),
      akuityIntelligence: s.optional(s.lazy(() => akuityKargoV1AkuityIntelligenceSchema)),
      backendIpAllowListEnabled: s.optional(s.boolean()),
      defaultShardAgent: s.optional(s.string()),
      gcConfig: s.optional(s.lazy(() => akuityKargoV1GarbageCollectorConfigSchema)),
      globalCredentialsNs: s.optional(s.array(s.string())),
      globalServiceAccountNs: s.optional(s.array(s.string())),
      ipAllowList: s.optional(s.array(s.lazy(() => akuityKargoV1KargoIpAllowListEntrySchema))),
      promoControllerEnabled: s.optional(s.boolean()),
      secrets: s.optional(s.lazy(() => akuityTypesSecretsV1SecretsManagementConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
