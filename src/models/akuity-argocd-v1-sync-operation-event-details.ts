import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1OperationInitiatorSchema,
  type AkuityArgocdV1OperationInitiator,
} from "./akuity-argocd-v1-operation-initiator.js";

export type AkuityArgocdV1SyncOperationEventDetails = {
  dryRun?: boolean;
  initiatedBy?: AkuityArgocdV1OperationInitiator;
  labels?: Record<string, string>;
  project?: string;
  prune?: boolean;
  repository?: string;
  revision?: string;
  syncOptions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1SyncOperationEventDetailsSchema: Schema<AkuityArgocdV1SyncOperationEventDetails> =
  s.object<AkuityArgocdV1SyncOperationEventDetails>(
    {
      dryRun: s.optional(s.boolean()),
      initiatedBy: s.optional(s.lazy(() => akuityArgocdV1OperationInitiatorSchema)),
      labels: s.optional(s.record(s.string(), s.string())),
      project: s.optional(s.string()),
      prune: s.optional(s.boolean()),
      repository: s.optional(s.string()),
      revision: s.optional(s.string()),
      syncOptions: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
