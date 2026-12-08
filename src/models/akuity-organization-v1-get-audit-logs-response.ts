import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditLogSchema,
  type AkuityOrganizationV1AuditLog,
} from "./akuity-organization-v1-audit-log.js";

export type AkuityOrganizationV1GetAuditLogsResponse = {
  items?: AkuityOrganizationV1AuditLog[];
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetAuditLogsResponseSchema: Schema<AkuityOrganizationV1GetAuditLogsResponse> =
  s.object<AkuityOrganizationV1GetAuditLogsResponse>(
    {
      items: s.optional(s.array(s.lazy(() => akuityOrganizationV1AuditLogSchema))),
      totalCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
