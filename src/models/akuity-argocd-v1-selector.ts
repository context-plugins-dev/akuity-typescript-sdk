import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SelectorOperatorSchema,
  type AkuityArgocdV1SelectorOperator,
} from "./akuity-argocd-v1-selector-operator.js";

export type AkuityArgocdV1Selector = {
  key?: string;
  selectorOperator?: AkuityArgocdV1SelectorOperator;
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SelectorSchema: Schema<AkuityArgocdV1Selector> = s.object<AkuityArgocdV1Selector>(
  {
    key: s.optional(s.string()),
    selectorOperator: s.optional(s.lazy(() => akuityArgocdV1SelectorOperatorSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
