import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1RedeliverNotificationRequest = {
  configId?: string;
  id?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1RedeliverNotificationRequestSchema: Schema<AkuityOrganizationV1RedeliverNotificationRequest> =
  s.object<AkuityOrganizationV1RedeliverNotificationRequest>(
    {
      configId: s.optional(s.string()),
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
