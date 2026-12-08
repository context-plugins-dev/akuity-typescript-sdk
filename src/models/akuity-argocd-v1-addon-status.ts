import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonHealthStatusSchema,
  type AkuityArgocdV1AddonHealthStatus,
} from "./akuity-argocd-v1-addon-health-status.js";
import {
  akuityArgocdV1ApplicationsHealthSchema,
  type AkuityArgocdV1ApplicationsHealth,
} from "./akuity-argocd-v1-applications-health.js";
import {
  akuityArgocdV1ApplicationsSyncStatusSchema,
  type AkuityArgocdV1ApplicationsSyncStatus,
} from "./akuity-argocd-v1-applications-sync-status.js";
import {
  akuityArgocdV1SourceUpdateResultSchema,
  type AkuityArgocdV1SourceUpdateResult,
} from "./akuity-argocd-v1-source-update-result.js";
import {
  akuityTypesStatusReconciliationV1StatusSchema,
  type AkuityTypesStatusReconciliationV1Status,
} from "./akuity-types-status-reconciliation-v1-status.js";

export type AkuityArgocdV1AddonStatus = {
  clusterCount?: number;
  clusterOverrides?: Record<string, AkuityArgocdV1AddonHealthStatus>;
  envOverrides?: Record<string, AkuityArgocdV1AddonHealthStatus>;
  hasError?: boolean;
  health?: AkuityArgocdV1ApplicationsHealth;
  lastSourceUpdateStatus?: AkuityArgocdV1SourceUpdateResult;
  lastSyncCommit?: string;
  lastSyncTime?: string;
  processedGeneration?: number;
  reconciliationStatus?: AkuityTypesStatusReconciliationV1Status;
  syncStatus?: AkuityArgocdV1ApplicationsSyncStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonStatusSchema: Schema<AkuityArgocdV1AddonStatus> =
  s.object<AkuityArgocdV1AddonStatus>(
    {
      clusterCount: s.optional(s.int()),
      clusterOverrides: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1AddonHealthStatusSchema),
        ),
      ),
      envOverrides: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1AddonHealthStatusSchema),
        ),
      ),
      hasError: s.optional(s.boolean()),
      health: s.optional(s.lazy(() => akuityArgocdV1ApplicationsHealthSchema)),
      lastSourceUpdateStatus: s.optional(s.lazy(() => akuityArgocdV1SourceUpdateResultSchema)),
      lastSyncCommit: s.optional(s.string()),
      lastSyncTime: s.optional(s.string()),
      processedGeneration: s.optional(s.int()),
      reconciliationStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusSchema)),
      syncStatus: s.optional(s.lazy(() => akuityArgocdV1ApplicationsSyncStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
