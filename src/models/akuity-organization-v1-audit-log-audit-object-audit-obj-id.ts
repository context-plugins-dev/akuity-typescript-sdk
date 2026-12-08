import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AuditLogAuditObjectAuditObjId = {
  group?: string;
  kind?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogAuditObjectAuditObjIdSchema: Schema<AkuityOrganizationV1AuditLogAuditObjectAuditObjId> =
  s.object<AkuityOrganizationV1AuditLogAuditObjectAuditObjId>(
    {
      group: s.optional(s.string()),
      kind: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
