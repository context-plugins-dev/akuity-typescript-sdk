import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditFiltersSchema,
  type AkuityOrganizationV1AuditFilters,
} from "./akuity-organization-v1-audit-filters.js";

export type AkuityExtensionV1ListAuditRecordForKargoProjectsRequest = {
  filters?: AkuityOrganizationV1AuditFilters;
  projectName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityExtensionV1ListAuditRecordForKargoProjectsRequestSchema: Schema<AkuityExtensionV1ListAuditRecordForKargoProjectsRequest> =
  s.object<AkuityExtensionV1ListAuditRecordForKargoProjectsRequest>(
    {
      filters: s.optional(s.lazy(() => akuityOrganizationV1AuditFiltersSchema)),
      projectName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
