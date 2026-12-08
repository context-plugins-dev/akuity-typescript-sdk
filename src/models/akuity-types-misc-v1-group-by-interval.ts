import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesMiscV1GroupByInterval = {
  GroupByIntervalUnspecified: "GROUP_BY_INTERVAL_UNSPECIFIED",
  GroupByIntervalMinute: "GROUP_BY_INTERVAL_MINUTE",
  GroupByIntervalHour: "GROUP_BY_INTERVAL_HOUR",
  GroupByIntervalDay: "GROUP_BY_INTERVAL_DAY",
  GroupByIntervalWeek: "GROUP_BY_INTERVAL_WEEK",
  GroupByIntervalMonth: "GROUP_BY_INTERVAL_MONTH",
  GroupByIntervalYear: "GROUP_BY_INTERVAL_YEAR",
} as const;
export type AkuityTypesMiscV1GroupByInterval =
  | (typeof AkuityTypesMiscV1GroupByInterval)[keyof typeof AkuityTypesMiscV1GroupByInterval]
  | (string & {});

export const akuityTypesMiscV1GroupByIntervalSchema: EnumSchema<AkuityTypesMiscV1GroupByInterval> =
  s.enumOf<AkuityTypesMiscV1GroupByInterval>(AkuityTypesMiscV1GroupByInterval);
