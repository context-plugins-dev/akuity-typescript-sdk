import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1AssistantToolCall = {
  arguments?: string;
  functionName?: string;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AssistantToolCallSchema: Schema<AkuityOrganizationV1AssistantToolCall> =
  s.object<AkuityOrganizationV1AssistantToolCall>(
    {
      arguments: s.optional(s.string()),
      functionName: s.optional(s.string()),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
