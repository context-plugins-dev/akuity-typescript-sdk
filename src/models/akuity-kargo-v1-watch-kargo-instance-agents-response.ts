import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityKargoV1KargoAgentSchema,
  type AkuityKargoV1KargoAgent,
} from "./akuity-kargo-v1-kargo-agent.js";
import {
  akuityTypesEventsV1EventTypeSchema,
  type AkuityTypesEventsV1EventType,
} from "./akuity-types-events-v1-event-type.js";

export type AkuityKargoV1WatchKargoInstanceAgentsResponse = {
  item?: AkuityKargoV1KargoAgent;
  type?: AkuityTypesEventsV1EventType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityKargoV1WatchKargoInstanceAgentsResponseSchema: Schema<AkuityKargoV1WatchKargoInstanceAgentsResponse> =
  s.object<AkuityKargoV1WatchKargoInstanceAgentsResponse>(
    {
      item: s.optional(s.lazy(() => akuityKargoV1KargoAgentSchema)),
      type: s.optional(s.lazy(() => akuityTypesEventsV1EventTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
