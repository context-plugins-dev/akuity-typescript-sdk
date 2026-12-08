import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest = {
  instanceQuota?: Record<string, number>;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1UpdateArgocdInstancesQuotaRequestSchema: Schema<AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest> =
  s.object<AkuityOrganizationV1UpdateArgocdInstancesQuotaRequest>(
    {
      instanceQuota: s.optional(s.record(s.string(), s.int())),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
