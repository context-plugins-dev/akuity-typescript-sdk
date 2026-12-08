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

export type AkuityArgocdV1AddonHealthStatus = {
  health?: AkuityArgocdV1ApplicationsHealth;
  syncStatus?: AkuityArgocdV1ApplicationsSyncStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonHealthStatusSchema: Schema<AkuityArgocdV1AddonHealthStatus> =
  s.object<AkuityArgocdV1AddonHealthStatus>(
    {
      health: s.optional(s.lazy(() => akuityArgocdV1ApplicationsHealthSchema)),
      syncStatus: s.optional(s.lazy(() => akuityArgocdV1ApplicationsSyncStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
