import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1AgentPermissionsRule = {
  apiGroups?: string[];
  resources?: string[];
  verbs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AgentPermissionsRuleSchema: Schema<AkuityArgocdV1AgentPermissionsRule> =
  s.object<AkuityArgocdV1AgentPermissionsRule>(
    {
      apiGroups: s.optional(s.array(s.string())),
      resources: s.optional(s.array(s.string())),
      verbs: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
