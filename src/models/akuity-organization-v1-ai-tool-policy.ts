import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1AiToolPolicyActionSchema,
  type AkuityOrganizationV1AiToolPolicyAction,
} from "./akuity-organization-v1-ai-tool-policy-action.js";
import {
  akuityOrganizationV1AiToolPolicyTargetSchema,
  type AkuityOrganizationV1AiToolPolicyTarget,
} from "./akuity-organization-v1-ai-tool-policy-target.js";

export type AkuityOrganizationV1AiToolPolicy = {
  action?: AkuityOrganizationV1AiToolPolicyAction;
  target?: AkuityOrganizationV1AiToolPolicyTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1AiToolPolicySchema: Schema<AkuityOrganizationV1AiToolPolicy> =
  s.object<AkuityOrganizationV1AiToolPolicy>(
    {
      action: s.optional(s.lazy(() => akuityOrganizationV1AiToolPolicyActionSchema)),
      target: s.optional(s.lazy(() => akuityOrganizationV1AiToolPolicyTargetSchema)),
    },
    { additionalProperties: s.json() },
  );
