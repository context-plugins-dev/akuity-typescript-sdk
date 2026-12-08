import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1CancelSubscriptionRequest = {
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1CancelSubscriptionRequestSchema: Schema<AkuityOrganizationV1CancelSubscriptionRequest> =
  s.object<AkuityOrganizationV1CancelSubscriptionRequest>(
    {
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
