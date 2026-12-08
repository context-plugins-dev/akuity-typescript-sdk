import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SyncOperationStatSchema,
  type AkuityArgocdV1SyncOperationStat,
} from "./akuity-argocd-v1-sync-operation-stat.js";

export type AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse = {
  syncOperationStats?: AkuityArgocdV1SyncOperationStat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityExtensionV1GetSyncOperationsStatsForApplicationResponseSchema: Schema<AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse> =
  s.object<AkuityExtensionV1GetSyncOperationsStatsForApplicationResponse>(
    {
      syncOperationStats: s.optional(s.array(s.lazy(() => akuityArgocdV1SyncOperationStatSchema))),
    },
    { additionalProperties: s.json() },
  );
