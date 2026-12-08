import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1AiToolApprovalStatus = {
  AiToolApprovalStatusUnspecified: "AI_TOOL_APPROVAL_STATUS_UNSPECIFIED",
  AiToolApprovalStatusApproved: "AI_TOOL_APPROVAL_STATUS_APPROVED",
  AiToolApprovalStatusRejected: "AI_TOOL_APPROVAL_STATUS_REJECTED",
} as const;
export type AkuityOrganizationV1AiToolApprovalStatus =
  | (typeof AkuityOrganizationV1AiToolApprovalStatus)[keyof typeof AkuityOrganizationV1AiToolApprovalStatus]
  | (string & {});

export const akuityOrganizationV1AiToolApprovalStatusSchema: EnumSchema<AkuityOrganizationV1AiToolApprovalStatus> =
  s.enumOf<AkuityOrganizationV1AiToolApprovalStatus>(AkuityOrganizationV1AiToolApprovalStatus);
