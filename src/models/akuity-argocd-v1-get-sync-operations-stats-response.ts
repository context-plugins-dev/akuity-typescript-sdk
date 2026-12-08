import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SyncOperationStatSchema,
  type AkuityArgocdV1SyncOperationStat,
} from "./akuity-argocd-v1-sync-operation-stat.js";

export type AkuityArgocdV1GetSyncOperationsStatsResponse = {
  syncOperationStats?: AkuityArgocdV1SyncOperationStat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetSyncOperationsStatsResponseSchema: Schema<AkuityArgocdV1GetSyncOperationsStatsResponse> =
  s.object<AkuityArgocdV1GetSyncOperationsStatsResponse>(
    {
      syncOperationStats: s.optional(s.array(s.lazy(() => akuityArgocdV1SyncOperationStatSchema))),
    },
    { additionalProperties: s.json() },
  );
