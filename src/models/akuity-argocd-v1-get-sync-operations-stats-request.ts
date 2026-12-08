import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SyncOperationFilterSchema,
  type AkuityArgocdV1SyncOperationFilter,
} from "./akuity-argocd-v1-sync-operation-filter.js";
import {
  akuityArgocdV1SyncOperationGroupFieldSchema,
  type AkuityArgocdV1SyncOperationGroupField,
} from "./akuity-argocd-v1-sync-operation-group-field.js";
import {
  akuityTypesMiscV1GroupByIntervalSchema,
  type AkuityTypesMiscV1GroupByInterval,
} from "./akuity-types-misc-v1-group-by-interval.js";

export type AkuityArgocdV1GetSyncOperationsStatsRequest = {
  filter?: AkuityArgocdV1SyncOperationFilter;
  groupByField?: AkuityArgocdV1SyncOperationGroupField;
  groupByLabelField?: string;
  interval?: AkuityTypesMiscV1GroupByInterval;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetSyncOperationsStatsRequestSchema: Schema<AkuityArgocdV1GetSyncOperationsStatsRequest> =
  s.object<AkuityArgocdV1GetSyncOperationsStatsRequest>(
    {
      filter: s.optional(s.lazy(() => akuityArgocdV1SyncOperationFilterSchema)),
      groupByField: s.optional(s.lazy(() => akuityArgocdV1SyncOperationGroupFieldSchema)),
      groupByLabelField: s.optional(s.string()),
      interval: s.optional(s.lazy(() => akuityTypesMiscV1GroupByIntervalSchema)),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
