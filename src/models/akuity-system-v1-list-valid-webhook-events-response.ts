import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuitySystemV1EventFiltersSchema,
  type AkuitySystemV1EventFilters,
} from "./akuity-system-v1-event-filters.js";

export type AkuitySystemV1ListValidWebhookEventsResponse = {
  events?: Record<string, AkuitySystemV1EventFilters>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuitySystemV1ListValidWebhookEventsResponseSchema: Schema<AkuitySystemV1ListValidWebhookEventsResponse> =
  s.object<AkuitySystemV1ListValidWebhookEventsResponse>(
    {
      events: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuitySystemV1EventFiltersSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
