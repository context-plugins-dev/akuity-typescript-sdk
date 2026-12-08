import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityOrganizationV1ScheduledTaskStatus = {
  ScheduledTaskStatusUnspecified: "SCHEDULED_TASK_STATUS_UNSPECIFIED",
  ScheduledTaskStatusActive: "SCHEDULED_TASK_STATUS_ACTIVE",
  ScheduledTaskStatusSuspended: "SCHEDULED_TASK_STATUS_SUSPENDED",
} as const;
export type AkuityOrganizationV1ScheduledTaskStatus =
  | (typeof AkuityOrganizationV1ScheduledTaskStatus)[keyof typeof AkuityOrganizationV1ScheduledTaskStatus]
  | (string & {});

export const akuityOrganizationV1ScheduledTaskStatusSchema: EnumSchema<AkuityOrganizationV1ScheduledTaskStatus> =
  s.enumOf<AkuityOrganizationV1ScheduledTaskStatus>(AkuityOrganizationV1ScheduledTaskStatus);
