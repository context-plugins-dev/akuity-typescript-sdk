import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityTypesSecretsV1LabelSelectorRequirement = {
  key?: string;
  operator?: string;
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesSecretsV1LabelSelectorRequirementSchema: Schema<AkuityTypesSecretsV1LabelSelectorRequirement> =
  s.object<AkuityTypesSecretsV1LabelSelectorRequirement>(
    {
      key: s.optional(s.string()),
      operator: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
