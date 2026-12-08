import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AkuityTypesEventsV1EventType = {
  EventTypeUnspecified: "EVENT_TYPE_UNSPECIFIED",
  EventTypeAdded: "EVENT_TYPE_ADDED",
  EventTypeModified: "EVENT_TYPE_MODIFIED",
  EventTypeDeleted: "EVENT_TYPE_DELETED",
} as const;
export type AkuityTypesEventsV1EventType =
  | (typeof AkuityTypesEventsV1EventType)[keyof typeof AkuityTypesEventsV1EventType]
  | (string & {});

export const akuityTypesEventsV1EventTypeSchema: EnumSchema<AkuityTypesEventsV1EventType> =
  s.enumOf<AkuityTypesEventsV1EventType>(AkuityTypesEventsV1EventType);
