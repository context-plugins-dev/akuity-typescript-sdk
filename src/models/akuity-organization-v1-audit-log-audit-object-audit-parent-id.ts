import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AuditLogAuditObjectAuditParentId = {
  applicationName?: string;
  name?: string;
  parentName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogAuditObjectAuditParentIdSchema: Schema<AkuityOrganizationV1AuditLogAuditObjectAuditParentId> =
  s.object<AkuityOrganizationV1AuditLogAuditObjectAuditParentId>(
    {
      applicationName: s.optional(s.string()),
      name: s.optional(s.string()),
      parentName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
