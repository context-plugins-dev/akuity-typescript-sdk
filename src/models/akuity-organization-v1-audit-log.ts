import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AuditLogAuditActorSchema,
  type AkuityOrganizationV1AuditLogAuditActor,
} from "./akuity-organization-v1-audit-log-audit-actor.js";
import {
  akuityOrganizationV1AuditLogAuditDetailsSchema,
  type AkuityOrganizationV1AuditLogAuditDetails,
} from "./akuity-organization-v1-audit-log-audit-details.js";
import {
  akuityOrganizationV1AuditLogAuditObjectSchema,
  type AkuityOrganizationV1AuditLogAuditObject,
} from "./akuity-organization-v1-audit-log-audit-object.js";

export type AkuityOrganizationV1AuditLog = {
  action?: string;
  actor?: AkuityOrganizationV1AuditLogAuditActor;
  count?: number;
  details?: AkuityOrganizationV1AuditLogAuditDetails;
  lastOccurredTimestamp?: string;
  object?: AkuityOrganizationV1AuditLogAuditObject;
  timestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogSchema: Schema<AkuityOrganizationV1AuditLog> =
  s.object<AkuityOrganizationV1AuditLog>(
    {
      action: s.optional(s.string()),
      actor: s.optional(s.lazy(() => akuityOrganizationV1AuditLogAuditActorSchema)),
      count: s.optional(s.int()),
      details: s.optional(s.lazy(() => akuityOrganizationV1AuditLogAuditDetailsSchema)),
      lastOccurredTimestamp: s.optional(s.string()),
      object: s.optional(s.lazy(() => akuityOrganizationV1AuditLogAuditObjectSchema)),
      timestamp: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
