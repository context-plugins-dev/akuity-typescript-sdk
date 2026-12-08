import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec = {
  controllerCpu?: string;
  controllerMemory?: string;
  repoServerCpu?: string;
  repoServerMemory?: string;
  repoServerReplicas?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1GetArgoCdAgentSizeSpecResponseSpecSchema: Schema<AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec> =
  s.object<AkuitySystemV1GetArgoCdAgentSizeSpecResponseSpec>(
    {
      controllerCpu: s.optional(s.string()),
      controllerMemory: s.optional(s.string()),
      repoServerCpu: s.optional(s.string()),
      repoServerMemory: s.optional(s.string()),
      repoServerReplicas: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
