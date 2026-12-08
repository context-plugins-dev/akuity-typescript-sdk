import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AuditLogAuditActor = {
  id?: string;
  ip?: string;
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogAuditActorSchema: Schema<AkuityOrganizationV1AuditLogAuditActor> =
  s.object<AkuityOrganizationV1AuditLogAuditActor>(
    {
      id: s.optional(s.string()),
      ip: s.optional(s.string()),
      type: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
