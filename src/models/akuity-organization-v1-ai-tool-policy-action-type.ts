import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1AiToolPolicyActionType = {
  AiToolPolicyActionTypeUnspecified: "AI_TOOL_POLICY_ACTION_TYPE_UNSPECIFIED",
  AiToolPolicyActionTypeMutable: "AI_TOOL_POLICY_ACTION_TYPE_MUTABLE",
  AiToolPolicyActionTypeReadonly: "AI_TOOL_POLICY_ACTION_TYPE_READONLY",
} as const;
export type AkuityOrganizationV1AiToolPolicyActionType =
  | (typeof AkuityOrganizationV1AiToolPolicyActionType)[keyof typeof AkuityOrganizationV1AiToolPolicyActionType]
  | (string & {});

export const akuityOrganizationV1AiToolPolicyActionTypeSchema: EnumSchema<AkuityOrganizationV1AiToolPolicyActionType> =
  s.enumOf<AkuityOrganizationV1AiToolPolicyActionType>(AkuityOrganizationV1AiToolPolicyActionType);
