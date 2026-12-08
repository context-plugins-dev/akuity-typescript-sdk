import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1CertificateStatusSchema,
  type AkuityKargoV1CertificateStatus,
} from "./akuity-kargo-v1-certificate-status.js";
import {
  akuityKargoV1KargoApiCmSchema,
  type AkuityKargoV1KargoApiCm,
} from "./akuity-kargo-v1-kargo-api-cm.js";
import {
  akuityKargoV1KargoApiSecretSchema,
  type AkuityKargoV1KargoApiSecret,
} from "./akuity-kargo-v1-kargo-api-secret.js";
import {
  akuityKargoV1KargoInstanceSpecSchema,
  type AkuityKargoV1KargoInstanceSpec,
} from "./akuity-kargo-v1-kargo-instance-spec.js";
import {
  akuityKargoV1KargoMiscellaneousSecretsSchema,
  type AkuityKargoV1KargoMiscellaneousSecrets,
} from "./akuity-kargo-v1-kargo-miscellaneous-secrets.js";
import {
  akuityKargoV1KargoOidcConfigSchema,
  type AkuityKargoV1KargoOidcConfig,
} from "./akuity-kargo-v1-kargo-oidc-config.js";
import {
  akuityTypesStatusHealthV1StatusSchema,
  type AkuityTypesStatusHealthV1Status,
} from "./akuity-types-status-health-v1-status.js";
import {
  akuityTypesStatusReconciliationV1StatusSchema,
  type AkuityTypesStatusReconciliationV1Status,
} from "./akuity-types-status-reconciliation-v1-status.js";

export type AkuityKargoV1KargoInstance = {
  apiCm?: AkuityKargoV1KargoApiCm;
  apiSecret?: AkuityKargoV1KargoApiSecret;
  certificateStatus?: AkuityKargoV1CertificateStatus;
  controllerCm?: Record<string, unknown>;
  deleteTime?: Date;
  description?: string;
  fqdn?: string;
  generation?: number;
  healthStatus?: AkuityTypesStatusHealthV1Status;
  hostname?: string;
  id?: string;
  miscellaneousSecrets?: AkuityKargoV1KargoMiscellaneousSecrets;
  name?: string;
  oidcConfig?: AkuityKargoV1KargoOidcConfig;
  ownerOrganizationName?: string;
  reconciliationStatus?: AkuityTypesStatusReconciliationV1Status;
  spec?: AkuityKargoV1KargoInstanceSpec;
  subdomain?: string;
  unsupportedVersion?: boolean;
  version?: string;
  webhookCm?: Record<string, unknown>;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1KargoInstanceSchema: Schema<AkuityKargoV1KargoInstance> =
  s.object<AkuityKargoV1KargoInstance>(
    {
      apiCm: s.optional(s.lazy(() => akuityKargoV1KargoApiCmSchema)),
      apiSecret: s.optional(s.lazy(() => akuityKargoV1KargoApiSecretSchema)),
      certificateStatus: s.optional(s.lazy(() => akuityKargoV1CertificateStatusSchema)),
      controllerCm: s.optional(s.record(s.string(), s.unknown())),
      deleteTime: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      fqdn: s.optional(s.string()),
      generation: s.optional(s.int()),
      healthStatus: s.optional(s.lazy(() => akuityTypesStatusHealthV1StatusSchema)),
      hostname: s.optional(s.string()),
      id: s.optional(s.string()),
      miscellaneousSecrets: s.optional(s.lazy(() => akuityKargoV1KargoMiscellaneousSecretsSchema)),
      name: s.optional(s.string()),
      oidcConfig: s.optional(s.lazy(() => akuityKargoV1KargoOidcConfigSchema)),
      ownerOrganizationName: s.optional(s.string()),
      reconciliationStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusSchema)),
      spec: s.optional(s.lazy(() => akuityKargoV1KargoInstanceSpecSchema)),
      subdomain: s.optional(s.string()),
      unsupportedVersion: s.optional(s.boolean()),
      version: s.optional(s.string()),
      webhookCm: s.optional(s.record(s.string(), s.unknown())),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
