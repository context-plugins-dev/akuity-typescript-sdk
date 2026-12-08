import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1AiToolPolicyAction = {
  AiToolPolicyActionUnspecified: "AI_TOOL_POLICY_ACTION_UNSPECIFIED",
  AiToolPolicyActionApprove: "AI_TOOL_POLICY_ACTION_APPROVE",
  AiToolPolicyActionRequireApproval: "AI_TOOL_POLICY_ACTION_REQUIRE_APPROVAL",
} as const;
export type AkuityOrganizationV1AiToolPolicyAction =
  | (typeof AkuityOrganizationV1AiToolPolicyAction)[keyof typeof AkuityOrganizationV1AiToolPolicyAction]
  | (string & {});

export const akuityOrganizationV1AiToolPolicyActionSchema: EnumSchema<AkuityOrganizationV1AiToolPolicyAction> =
  s.enumOf<AkuityOrganizationV1AiToolPolicyAction>(AkuityOrganizationV1AiToolPolicyAction);
