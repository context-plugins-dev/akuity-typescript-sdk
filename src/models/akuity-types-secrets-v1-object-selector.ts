import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesSecretsV1LabelSelectorRequirementSchema,
  type AkuityTypesSecretsV1LabelSelectorRequirement,
} from "./akuity-types-secrets-v1-label-selector-requirement.js";

export type AkuityTypesSecretsV1ObjectSelector = {
  matchExpressions?: AkuityTypesSecretsV1LabelSelectorRequirement[];
  matchLabels?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityTypesSecretsV1ObjectSelectorSchema: Schema<AkuityTypesSecretsV1ObjectSelector> =
  s.object<AkuityTypesSecretsV1ObjectSelector>(
    {
      matchExpressions: s.optional(s.array(s.lazy(() => akuityTypesSecretsV1LabelSelectorRequirementSchema))),
      matchLabels: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
