import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ScheduledTaskOverview = {
  activeTaskCount?: number;
  totalTaskCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ScheduledTaskOverviewSchema: Schema<AkuityOrganizationV1ScheduledTaskOverview> =
  s.object<AkuityOrganizationV1ScheduledTaskOverview>(
    {
      activeTaskCount: s.optional(s.int()),
      totalTaskCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
