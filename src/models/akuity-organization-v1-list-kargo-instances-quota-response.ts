import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KargoInstanceQuotaSchema,
  type AkuityOrganizationV1KargoInstanceQuota,
} from "./akuity-organization-v1-kargo-instance-quota.js";

export type AkuityOrganizationV1ListKargoInstancesQuotaResponse = {
  instances?: AkuityOrganizationV1KargoInstanceQuota[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKargoInstancesQuotaResponseSchema: Schema<AkuityOrganizationV1ListKargoInstancesQuotaResponse> =
  s.object<AkuityOrganizationV1ListKargoInstancesQuotaResponse>(
    {
      instances: s.optional(s.array(s.lazy(() => akuityOrganizationV1KargoInstanceQuotaSchema))),
    },
    { additionalProperties: s.json() },
  );
