import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditLogSchema,
  type AkuityOrganizationV1AuditLog,
} from "./akuity-organization-v1-audit-log.js";

export type AkuityOrganizationV1ListKubernetesAuditLogsResponse = {
  count?: number;
  items?: AkuityOrganizationV1AuditLog[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesAuditLogsResponseSchema: Schema<AkuityOrganizationV1ListKubernetesAuditLogsResponse> =
  s.object<AkuityOrganizationV1ListKubernetesAuditLogsResponse>(
    {
      count: s.optional(s.int()),
      items: s.optional(s.array(s.lazy(() => akuityOrganizationV1AuditLogSchema))),
    },
    { additionalProperties: s.json() },
  );
