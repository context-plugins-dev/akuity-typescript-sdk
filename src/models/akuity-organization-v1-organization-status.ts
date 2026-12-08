import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1OrganizationStatus = {
  billingUpdating?: boolean;
  expiry?: string;
  state?: string;
  trial?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1OrganizationStatusSchema: Schema<AkuityOrganizationV1OrganizationStatus> =
  s.object<AkuityOrganizationV1OrganizationStatus>(
    {
      billingUpdating: s.optional(s.boolean()),
      expiry: s.optional(s.string()),
      state: s.optional(s.string()),
      trial: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
