import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1GetKargoAgentSizeSpecResponseSpec = {
  controllerCpu?: string;
  controllerMemory?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetKargoAgentSizeSpecResponseSpecSchema: Schema<AkuitySystemV1GetKargoAgentSizeSpecResponseSpec> =
  s.object<AkuitySystemV1GetKargoAgentSizeSpecResponseSpec>(
    {
      controllerCpu: s.optional(s.string()),
      controllerMemory: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
