import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1LabelSelectorRequirementSchema,
  type AkuityArgocdV1LabelSelectorRequirement,
} from "./akuity-argocd-v1-label-selector-requirement.js";

export type AkuityArgocdV1ObjectSelector = {
  matchExpressions?: AkuityArgocdV1LabelSelectorRequirement[];
  matchLabels?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ObjectSelectorSchema: Schema<AkuityArgocdV1ObjectSelector> =
  s.object<AkuityArgocdV1ObjectSelector>(
    {
      matchExpressions: s.optional(s.array(s.lazy(() => akuityArgocdV1LabelSelectorRequirementSchema))),
      matchLabels: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
