import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1AddonSchema, type AkuityArgocdV1Addon } from "./akuity-argocd-v1-addon.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityArgocdV1WatchInstanceAddonsResponse = {
  item?: AkuityArgocdV1Addon;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1WatchInstanceAddonsResponseSchema: Schema<AkuityArgocdV1WatchInstanceAddonsResponse> =
  s.object<AkuityArgocdV1WatchInstanceAddonsResponse>(
    {
      item: s.optional(s.lazy(() => akuityArgocdV1AddonSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
