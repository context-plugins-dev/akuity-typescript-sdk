import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1PromotionFieldSchema,
  type AkuityKargoV1PromotionField,
} from "./akuity-kargo-v1-promotion-field.js";
import {
  akuityKargoV1PromotionFilterSchema,
  type AkuityKargoV1PromotionFilter,
} from "./akuity-kargo-v1-promotion-filter.js";

export type AkuityKargoV1GetPromotionEventsRequest = {
  field?: AkuityKargoV1PromotionField;
  fieldLike?: string;
  filter?: AkuityKargoV1PromotionFilter;
  limit?: string;
  offset?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1GetPromotionEventsRequestSchema: Schema<AkuityKargoV1GetPromotionEventsRequest> =
  s.object<AkuityKargoV1GetPromotionEventsRequest>(
    {
      field: s.optional(s.lazy(() => akuityKargoV1PromotionFieldSchema)),
      fieldLike: s.optional(s.string()),
      filter: s.optional(s.lazy(() => akuityKargoV1PromotionFilterSchema)),
      limit: s.optional(s.string()),
      offset: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
