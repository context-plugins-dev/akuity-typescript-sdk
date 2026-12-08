import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1InstanceQuotaSummarySchema,
  type AkuityOrganizationV1InstanceQuotaSummary,
} from "./akuity-organization-v1-instance-quota-summary.js";

export type AkuityOrganizationV1KargoInstanceQuota = {
  currentStageCount?: number;
  instance?: AkuityOrganizationV1InstanceQuotaSummary;
  maxStageCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1KargoInstanceQuotaSchema: Schema<AkuityOrganizationV1KargoInstanceQuota> =
  s.object<AkuityOrganizationV1KargoInstanceQuota>(
    {
      currentStageCount: s.optional(s.int()),
      instance: s.optional(s.lazy(() => akuityOrganizationV1InstanceQuotaSummarySchema)),
      maxStageCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
