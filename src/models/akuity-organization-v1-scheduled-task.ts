import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ScheduledTaskStatusSchema,
  type AkuityOrganizationV1ScheduledTaskStatus,
} from "./akuity-organization-v1-scheduled-task-status.js";

export type AkuityOrganizationV1ScheduledTask = {
  cronExpression?: string;
  executionCount?: number;
  jobDescription?: string;
  lastExecutionTime?: Date;
  nextExecutionTime?: Date;
  schedule?: string;
  scheduledTaskNumber?: number;
  slackChannelNames?: string[];
  status?: AkuityOrganizationV1ScheduledTaskStatus;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ScheduledTaskSchema: Schema<AkuityOrganizationV1ScheduledTask> =
  s.object<AkuityOrganizationV1ScheduledTask>(
    {
      cronExpression: s.optional(s.string()),
      executionCount: s.optional(s.int()),
      jobDescription: s.optional(s.string()),
      lastExecutionTime: s.optional(s.dateTime()),
      nextExecutionTime: s.optional(s.dateTime()),
      schedule: s.optional(s.string()),
      scheduledTaskNumber: s.optional(s.int()),
      slackChannelNames: s.optional(s.array(s.string())),
      status: s.optional(s.lazy(() => akuityOrganizationV1ScheduledTaskStatusSchema)),
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
