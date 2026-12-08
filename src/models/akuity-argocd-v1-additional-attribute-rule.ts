import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AdditionalAttributeRule = {
  annotations?: string[];
  group?: string;
  kind?: string;
  labels?: string[];
  namespace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AdditionalAttributeRuleSchema: Schema<AkuityArgocdV1AdditionalAttributeRule> =
  s.object<AkuityArgocdV1AdditionalAttributeRule>(
    {
      annotations: s.optional(s.array(s.string())),
      group: s.optional(s.string()),
      kind: s.optional(s.string()),
      labels: s.optional(s.array(s.string())),
      namespace: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
