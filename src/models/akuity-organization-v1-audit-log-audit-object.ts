import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditLogAuditObjectAuditObjIdSchema,
  type AkuityOrganizationV1AuditLogAuditObjectAuditObjId,
} from "./akuity-organization-v1-audit-log-audit-object-audit-obj-id.js";
import {
  akuityOrganizationV1AuditLogAuditObjectAuditParentIdSchema,
  type AkuityOrganizationV1AuditLogAuditObjectAuditParentId,
} from "./akuity-organization-v1-audit-log-audit-object-audit-parent-id.js";

export type AkuityOrganizationV1AuditLogAuditObject = {
  id?: AkuityOrganizationV1AuditLogAuditObjectAuditObjId;
  parentId?: AkuityOrganizationV1AuditLogAuditObjectAuditParentId;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogAuditObjectSchema: Schema<AkuityOrganizationV1AuditLogAuditObject> =
  s.object<AkuityOrganizationV1AuditLogAuditObject>(
    {
      id: s.optional(s.lazy(() => akuityOrganizationV1AuditLogAuditObjectAuditObjIdSchema)),
      parentId: s.optional(s.lazy(() => akuityOrganizationV1AuditLogAuditObjectAuditParentIdSchema)),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
