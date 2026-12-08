import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1NameConfig = {
  minClusterNameLength?: string;
  minInstanceNameLength?: string;
  minOrganizationNameLength?: string;
  minSubdomainNameLength?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1NameConfigSchema: Schema<AkuitySystemV1NameConfig> =
  s.object<AkuitySystemV1NameConfig>(
    {
      minClusterNameLength: s.optional(s.string()),
      minInstanceNameLength: s.optional(s.string()),
      minOrganizationNameLength: s.optional(s.string()),
      minSubdomainNameLength: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
