import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ParameterAnnouncement = {
  array?: string[];
  collectionType?: string;
  itemType?: string;
  map?: Record<string, string>;
  name?: string;
  required?: boolean;
  string?: string;
  title?: string;
  tooltip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ParameterAnnouncementSchema: Schema<AkuityArgocdV1ParameterAnnouncement> =
  s.object<AkuityArgocdV1ParameterAnnouncement>(
    {
      array: s.optional(s.array(s.string())),
      collectionType: s.optional(s.string()),
      itemType: s.optional(s.string()),
      map: s.optional(s.record(s.string(), s.string())),
      name: s.optional(s.string()),
      required: s.optional(s.boolean()),
      string: s.optional(s.string()),
      title: s.optional(s.string()),
      tooltip: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
