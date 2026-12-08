import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1SyncOperationFieldSchema,
  type AkuityArgocdV1SyncOperationField,
} from "./akuity-argocd-v1-sync-operation-field.js";
import {
  akuityArgocdV1SyncOperationFilterSchema,
  type AkuityArgocdV1SyncOperationFilter,
} from "./akuity-argocd-v1-sync-operation-filter.js";

export type AkuityArgocdV1GetSyncOperationsEventsRequest = {
  field?: AkuityArgocdV1SyncOperationField;
  fieldLike?: string;
  filter?: AkuityArgocdV1SyncOperationFilter;
  limit?: string;
  offset?: string;
  organizationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetSyncOperationsEventsRequestSchema: Schema<AkuityArgocdV1GetSyncOperationsEventsRequest> =
  s.object<AkuityArgocdV1GetSyncOperationsEventsRequest>(
    {
      field: s.optional(s.lazy(() => akuityArgocdV1SyncOperationFieldSchema)),
      fieldLike: s.optional(s.string()),
      filter: s.optional(s.lazy(() => akuityArgocdV1SyncOperationFilterSchema)),
      limit: s.optional(s.string()),
      offset: s.optional(s.string()),
      organizationId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
