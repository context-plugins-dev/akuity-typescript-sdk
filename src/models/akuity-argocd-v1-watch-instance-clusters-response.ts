import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ClusterSchema, type AkuityArgocdV1Cluster } from "./akuity-argocd-v1-cluster.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityArgocdV1WatchInstanceClustersResponse = {
  item?: AkuityArgocdV1Cluster;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1WatchInstanceClustersResponseSchema: Schema<AkuityArgocdV1WatchInstanceClustersResponse> =
  s.object<AkuityArgocdV1WatchInstanceClustersResponse>(
    {
      item: s.optional(s.lazy(() => akuityArgocdV1ClusterSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
