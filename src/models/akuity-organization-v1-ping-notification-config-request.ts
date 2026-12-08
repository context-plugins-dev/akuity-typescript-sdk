import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1PingNotificationConfigRequest = {
  id?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1PingNotificationConfigRequestSchema: Schema<AkuityOrganizationV1PingNotificationConfigRequest> =
  s.object<AkuityOrganizationV1PingNotificationConfigRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
