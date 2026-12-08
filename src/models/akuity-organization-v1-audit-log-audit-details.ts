import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AuditLogAuditDetails = {
  actionType?: string;
  message?: string;
  patch?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AuditLogAuditDetailsSchema: Schema<AkuityOrganizationV1AuditLogAuditDetails> =
  s.object<AkuityOrganizationV1AuditLogAuditDetails>(
    {
      actionType: s.optional(s.string()),
      message: s.optional(s.string()),
      patch: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
