import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityAccesscontrolV1PermissionsSchema,
  type AkuityAccesscontrolV1Permissions,
} from "./akuity-accesscontrol-v1-permissions.js";
import {
  akuityOrganizationV1AiSettingsSchema,
  type AkuityOrganizationV1AiSettings,
} from "./akuity-organization-v1-ai-settings.js";
import {
  akuityOrganizationV1MfaSettingsSchema,
  type AkuityOrganizationV1MfaSettings,
} from "./akuity-organization-v1-mfa-settings.js";
import {
  akuityOrganizationV1OrganizationStatusSchema,
  type AkuityOrganizationV1OrganizationStatus,
} from "./akuity-organization-v1-organization-status.js";
import {
  akuityTypesFeaturesV1OrganizationQuotaSchema,
  type AkuityTypesFeaturesV1OrganizationQuota,
} from "./akuity-types-features-v1-organization-quota.js";
import {
  akuityTypesFeaturesV1OrganizationUsageSchema,
  type AkuityTypesFeaturesV1OrganizationUsage,
} from "./akuity-types-features-v1-organization-usage.js";

export type AkuityOrganizationV1Organization = {
  aiSettings?: AkuityOrganizationV1AiSettings;
  createTime?: Date;
  id?: string;
  maxApplications?: string;
  maxClusters?: string;
  maxInstances?: string;
  mfaSettings?: AkuityOrganizationV1MfaSettings;
  name?: string;
  permissions?: AkuityAccesscontrolV1Permissions;
  plan?: string;
  quota?: AkuityTypesFeaturesV1OrganizationQuota;
  status?: AkuityOrganizationV1OrganizationStatus;
  usage?: AkuityTypesFeaturesV1OrganizationUsage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OrganizationSchema: Schema<AkuityOrganizationV1Organization> =
  s.object<AkuityOrganizationV1Organization>(
    {
      aiSettings: s.optional(s.lazy(() => akuityOrganizationV1AiSettingsSchema)),
      createTime: s.optional(s.dateTime()),
      id: s.optional(s.string()),
      maxApplications: s.optional(s.string()),
      maxClusters: s.optional(s.string()),
      maxInstances: s.optional(s.string()),
      mfaSettings: s.optional(s.lazy(() => akuityOrganizationV1MfaSettingsSchema)),
      name: s.optional(s.string()),
      permissions: s.optional(s.lazy(() => akuityAccesscontrolV1PermissionsSchema)),
      plan: s.optional(s.string()),
      quota: s.optional(s.lazy(() => akuityTypesFeaturesV1OrganizationQuotaSchema)),
      status: s.optional(s.lazy(() => akuityOrganizationV1OrganizationStatusSchema)),
      usage: s.optional(s.lazy(() => akuityTypesFeaturesV1OrganizationUsageSchema)),
    },
    { additionalProperties: s.json() },
  );
