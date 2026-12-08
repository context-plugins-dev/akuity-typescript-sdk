import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1GetArgoCdAgentSizeSpecResponseSpecSchema,
  type AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec,
} from "./akuity-system-v1-get-argo-cd-agent-size-spec-response-spec.js";

export type AkuitySystemV1GetArgoCdAgentSizeSpecResponse = {
  large?: AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec;
  medium?: AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec;
  small?: AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetArgoCdAgentSizeSpecResponseSchema: Schema<AkuitySystemV1GetArgoCdAgentSizeSpecResponse> =
  s.object<AkuitySystemV1GetArgoCdAgentSizeSpecResponse>(
    {
      large: s.optional(s.lazy(() => akuitySystemV1GetArgoCdAgentSizeSpecResponseSpecSchema)),
      medium: s.optional(s.lazy(() => akuitySystemV1GetArgoCdAgentSizeSpecResponseSpecSchema)),
      small: s.optional(s.lazy(() => akuitySystemV1GetArgoCdAgentSizeSpecResponseSpecSchema)),
    },
    { additionalProperties: s.json() },
  );
