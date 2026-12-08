import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateKargoInstancesQuotaRequest = {
  instanceQuota?: Record<string, number>;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateKargoInstancesQuotaRequestSchema: Schema<AkuityOrganizationV1UpdateKargoInstancesQuotaRequest> =
  s.object<AkuityOrganizationV1UpdateKargoInstancesQuotaRequest>(
    {
      instanceQuota: s.optional(s.record(s.string(), s.int())),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
