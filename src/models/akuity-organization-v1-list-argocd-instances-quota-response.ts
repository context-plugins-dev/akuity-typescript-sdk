import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1InstanceQuotaSchema,
  type AkuityOrganizationV1InstanceQuota,
} from "./akuity-organization-v1-instance-quota.js";

export type AkuityOrganizationV1ListArgocdInstancesQuotaResponse = {
  instances?: AkuityOrganizationV1InstanceQuota[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListArgocdInstancesQuotaResponseSchema: Schema<AkuityOrganizationV1ListArgocdInstancesQuotaResponse> =
  s.object<AkuityOrganizationV1ListArgocdInstancesQuotaResponse>(
    {
      instances: s.optional(s.array(s.lazy(() => akuityOrganizationV1InstanceQuotaSchema))),
    },
    { additionalProperties: s.json() },
  );
