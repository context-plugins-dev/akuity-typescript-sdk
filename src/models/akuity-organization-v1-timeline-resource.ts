import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1TimelineResource = {
  clusterId?: string;
  instanceId?: string;
  timelineResourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1TimelineResourceSchema: Schema<AkuityOrganizationV1TimelineResource> =
  s.object<AkuityOrganizationV1TimelineResource>(
    {
      clusterId: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      timelineResourceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
