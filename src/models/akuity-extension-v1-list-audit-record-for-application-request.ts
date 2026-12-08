import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditFiltersSchema,
  type AkuityOrganizationV1AuditFilters,
} from "./akuity-organization-v1-audit-filters.js";

export type AkuityExtensionV1ListAuditRecordForApplicationRequest = {
  filters?: AkuityOrganizationV1AuditFilters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityExtensionV1ListAuditRecordForApplicationRequestSchema: Schema<AkuityExtensionV1ListAuditRecordForApplicationRequest> =
  s.object<AkuityExtensionV1ListAuditRecordForApplicationRequest>(
    {
      filters: s.optional(s.lazy(() => akuityOrganizationV1AuditFiltersSchema)),
    },
    { additionalProperties: s.json() },
  );
