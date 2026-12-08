import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1TimelineResourceSchema,
  type AkuityOrganizationV1TimelineResource,
} from "./akuity-organization-v1-timeline-resource.js";

export type AkuityOrganizationV1ListKubernetesTimelineResourcesResponse = {
  count?: number;
  resources?: AkuityOrganizationV1TimelineResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesTimelineResourcesResponseSchema: Schema<AkuityOrganizationV1ListKubernetesTimelineResourcesResponse> =
  s.object<AkuityOrganizationV1ListKubernetesTimelineResourcesResponse>(
    {
      count: s.optional(s.int()),
      resources: s.optional(s.array(s.lazy(() => akuityOrganizationV1TimelineResourceSchema))),
    },
    { additionalProperties: s.json() },
  );
