import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SyncOperationEventSchema,
  type AkuityArgocdV1SyncOperationEvent,
} from "./akuity-argocd-v1-sync-operation-event.js";

export type AkuityArgocdV1GetSyncOperationsEventsResponse = {
  count?: string;
  fieldResult?: string[];
  syncOperationEvents?: AkuityArgocdV1SyncOperationEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetSyncOperationsEventsResponseSchema: Schema<AkuityArgocdV1GetSyncOperationsEventsResponse> =
  s.object<AkuityArgocdV1GetSyncOperationsEventsResponse>(
    {
      count: s.optional(s.string()),
      fieldResult: s.optional(s.array(s.string())),
      syncOperationEvents: s.optional(s.array(s.lazy(() => akuityArgocdV1SyncOperationEventSchema))),
    },
    { additionalProperties: s.json() },
  );
