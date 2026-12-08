import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SyncOperationEventDetailsSchema,
  type AkuityArgocdV1SyncOperationEventDetails,
} from "./akuity-argocd-v1-sync-operation-event-details.js";

export type AkuityArgocdV1SyncOperationEvent = {
  applicationName?: string;
  count?: number;
  details?: AkuityArgocdV1SyncOperationEventDetails;
  duration?: number;
  endTime?: string;
  id?: string;
  instanceId?: string;
  lastOccurredTimestamp?: string;
  resultMessage?: string;
  resultPhase?: string;
  startTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SyncOperationEventSchema: Schema<AkuityArgocdV1SyncOperationEvent> =
  s.object<AkuityArgocdV1SyncOperationEvent>(
    {
      applicationName: s.optional(s.string()),
      count: s.optional(s.int()),
      details: s.optional(s.lazy(() => akuityArgocdV1SyncOperationEventDetailsSchema)),
      duration: s.optional(s.int()),
      endTime: s.optional(s.string()),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      lastOccurredTimestamp: s.optional(s.string()),
      resultMessage: s.optional(s.string()),
      resultPhase: s.optional(s.string()),
      startTime: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
