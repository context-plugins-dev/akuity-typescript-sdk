import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesStatusReconciliationV1StatusSchema,
  type AkuityTypesStatusReconciliationV1Status,
} from "./akuity-types-status-reconciliation-v1-status.js";

export type AkuityArgocdV1RepoStatus = {
  addonCount?: number;
  lastSyncCommit?: string;
  lastSyncTime?: string;
  processedGeneration?: number;
  reconciliationStatus?: AkuityTypesStatusReconciliationV1Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RepoStatusSchema: Schema<AkuityArgocdV1RepoStatus> =
  s.object<AkuityArgocdV1RepoStatus>(
    {
      addonCount: s.optional(s.int()),
      lastSyncCommit: s.optional(s.string()),
      lastSyncTime: s.optional(s.string()),
      processedGeneration: s.optional(s.int()),
      reconciliationStatus: s.optional(s.lazy(() => akuityTypesStatusReconciliationV1StatusSchema)),
    },
    { additionalProperties: s.json() },
  );
