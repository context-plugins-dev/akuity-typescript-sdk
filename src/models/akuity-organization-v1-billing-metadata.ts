import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1BillingMetadata = {
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1BillingMetadataSchema: Schema<AkuityOrganizationV1BillingMetadata> =
  s.object<AkuityOrganizationV1BillingMetadata>(
    {
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
