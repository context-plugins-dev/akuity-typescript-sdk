import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1InstanceQuotaSummary = {
  id?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1InstanceQuotaSummarySchema: Schema<AkuityOrganizationV1InstanceQuotaSummary> =
  s.object<AkuityOrganizationV1InstanceQuotaSummary>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
