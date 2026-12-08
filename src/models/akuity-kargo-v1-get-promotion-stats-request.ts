import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PromotionFilterSchema,
  type AkuityKargoV1PromotionFilter,
} from "./akuity-kargo-v1-promotion-filter.js";
import {
  akuityKargoV1PromotionGroupFieldSchema,
  type AkuityKargoV1PromotionGroupField,
} from "./akuity-kargo-v1-promotion-group-field.js";
import {
  akuityTypesMiscV1GroupByIntervalSchema,
  type AkuityTypesMiscV1GroupByInterval,
} from "./akuity-types-misc-v1-group-by-interval.js";

export type AkuityKargoV1GetPromotionStatsRequest = {
  filter?: AkuityKargoV1PromotionFilter;
  groupByField?: AkuityKargoV1PromotionGroupField;
  interval?: AkuityTypesMiscV1GroupByInterval;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetPromotionStatsRequestSchema: Schema<AkuityKargoV1GetPromotionStatsRequest> =
  s.object<AkuityKargoV1GetPromotionStatsRequest>(
    {
      filter: s.optional(s.lazy(() => akuityKargoV1PromotionFilterSchema)),
      groupByField: s.optional(s.lazy(() => akuityKargoV1PromotionGroupFieldSchema)),
      interval: s.optional(s.lazy(() => akuityTypesMiscV1GroupByIntervalSchema)),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
