import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ApplicationsHealthSchema,
  type AkuityArgocdV1ApplicationsHealth,
} from "./akuity-argocd-v1-applications-health.js";
import {
  akuityArgocdV1ApplicationsSyncStatusSchema,
  type AkuityArgocdV1ApplicationsSyncStatus,
} from "./akuity-argocd-v1-applications-sync-status.js";

export type AkuityArgocdV1ApplicationsStatus = {
  appOfAppCount?: number;
  applicationCount?: number;
  errorCount?: number;
  health?: AkuityArgocdV1ApplicationsHealth;
  resourcesCount?: number;
  syncInProgressCount?: number;
  syncStatus?: AkuityArgocdV1ApplicationsSyncStatus;
  warningCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ApplicationsStatusSchema: Schema<AkuityArgocdV1ApplicationsStatus> =
  s.object<AkuityArgocdV1ApplicationsStatus>(
    {
      appOfAppCount: s.optional(s.int()),
      applicationCount: s.optional(s.int()),
      errorCount: s.optional(s.int()),
      health: s.optional(s.lazy(() => akuityArgocdV1ApplicationsHealthSchema)),
      resourcesCount: s.optional(s.int()),
      syncInProgressCount: s.optional(s.int()),
      syncStatus: s.optional(s.lazy(() => akuityArgocdV1ApplicationsSyncStatusSchema)),
      warningCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
