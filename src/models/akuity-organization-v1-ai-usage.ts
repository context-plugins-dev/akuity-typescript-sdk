import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AiUsage = {
  cost?: number;
  tokens?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiUsageSchema: Schema<AkuityOrganizationV1AiUsage> =
  s.object<AkuityOrganizationV1AiUsage>(
    {
      cost: s.optional(s.float64()),
      tokens: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
