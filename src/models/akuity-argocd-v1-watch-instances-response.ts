import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1InstanceSchema, type AkuityArgocdV1Instance } from "./akuity-argocd-v1-instance.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityArgocdV1WatchInstancesResponse = {
  item?: AkuityArgocdV1Instance;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1WatchInstancesResponseSchema: Schema<AkuityArgocdV1WatchInstancesResponse> =
  s.object<AkuityArgocdV1WatchInstancesResponse>(
    {
      item: s.optional(s.lazy(() => akuityArgocdV1InstanceSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
