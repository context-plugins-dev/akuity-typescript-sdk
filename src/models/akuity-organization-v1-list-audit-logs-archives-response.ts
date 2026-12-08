import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditLogArchiveSchema,
  type AkuityOrganizationV1AuditLogArchive,
} from "./akuity-organization-v1-audit-log-archive.js";

export type AkuityOrganizationV1ListAuditLogsArchivesResponse = {
  archives?: AkuityOrganizationV1AuditLogArchive[];
  totalArchivesCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListAuditLogsArchivesResponseSchema: Schema<AkuityOrganizationV1ListAuditLogsArchivesResponse> =
  s.object<AkuityOrganizationV1ListAuditLogsArchivesResponse>(
    {
      archives: s.optional(s.array(s.lazy(() => akuityOrganizationV1AuditLogArchiveSchema))),
      totalArchivesCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
