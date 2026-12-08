import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoInstanceSchema,
  type AkuityKargoV1KargoInstance,
} from "./akuity-kargo-v1-kargo-instance.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityKargoV1WatchKargoInstancesResponse = {
  item?: AkuityKargoV1KargoInstance;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1WatchKargoInstancesResponseSchema: Schema<AkuityKargoV1WatchKargoInstancesResponse> =
  s.object<AkuityKargoV1WatchKargoInstancesResponse>(
    {
      item: s.optional(s.lazy(() => akuityKargoV1KargoInstanceSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
