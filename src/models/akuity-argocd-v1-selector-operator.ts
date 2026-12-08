import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityArgocdV1SelectorOperator = {
  SelectorOperatorUnspecified: "SELECTOR_OPERATOR_UNSPECIFIED",
  SelectorOperatorIn: "SELECTOR_OPERATOR_IN",
  SelectorOperatorNotIn: "SELECTOR_OPERATOR_NOT_IN",
} as const;
export type AkuityArgocdV1SelectorOperator =
  | (typeof AkuityArgocdV1SelectorOperator)[keyof typeof AkuityArgocdV1SelectorOperator]
  | (string & {});

export const akuityArgocdV1SelectorOperatorSchema: EnumSchema<AkuityArgocdV1SelectorOperator> =
  s.enumOf<AkuityArgocdV1SelectorOperator>(AkuityArgocdV1SelectorOperator);
