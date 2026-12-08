import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PromotionFilterSchema,
  type AkuityKargoV1PromotionFilter,
} from "./akuity-kargo-v1-promotion-filter.js";

export type AkuityKargoV1GetStageSpecificStatsRequest = {
  filter?: AkuityKargoV1PromotionFilter;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetStageSpecificStatsRequestSchema: Schema<AkuityKargoV1GetStageSpecificStatsRequest> =
  s.object<AkuityKargoV1GetStageSpecificStatsRequest>(
    {
      filter: s.optional(s.lazy(() => akuityKargoV1PromotionFilterSchema)),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
