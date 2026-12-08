import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1GetKargoAgentSizeSpecResponseSpecSchema,
  type AkuitySystemV1GetKargoAgentSizeSpecResponseSpec,
} from "./akuity-system-v1-get-kargo-agent-size-spec-response-spec.js";

export type AkuitySystemV1GetKargoAgentSizeSpecResponse = {
  large?: AkuitySystemV1GetKargoAgentSizeSpecResponseSpec;
  medium?: AkuitySystemV1GetKargoAgentSizeSpecResponseSpec;
  small?: AkuitySystemV1GetKargoAgentSizeSpecResponseSpec;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetKargoAgentSizeSpecResponseSchema: Schema<AkuitySystemV1GetKargoAgentSizeSpecResponse> =
  s.object<AkuitySystemV1GetKargoAgentSizeSpecResponse>(
    {
      large: s.optional(s.lazy(() => akuitySystemV1GetKargoAgentSizeSpecResponseSpecSchema)),
      medium: s.optional(s.lazy(() => akuitySystemV1GetKargoAgentSizeSpecResponseSpecSchema)),
      small: s.optional(s.lazy(() => akuitySystemV1GetKargoAgentSizeSpecResponseSpecSchema)),
    },
    { additionalProperties: s.json() },
  );
