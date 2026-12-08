import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1InstanceQuotaSummarySchema,
  type AkuityOrganizationV1InstanceQuotaSummary,
} from "./akuity-organization-v1-instance-quota-summary.js";

export type AkuityOrganizationV1InstanceQuota = {
  currentAppsCount?: number;
  instance?: AkuityOrganizationV1InstanceQuotaSummary;
  maxAppsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1InstanceQuotaSchema: Schema<AkuityOrganizationV1InstanceQuota> =
  s.object<AkuityOrganizationV1InstanceQuota>(
    {
      currentAppsCount: s.optional(s.int()),
      instance: s.optional(s.lazy(() => akuityOrganizationV1InstanceQuotaSummarySchema)),
      maxAppsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
