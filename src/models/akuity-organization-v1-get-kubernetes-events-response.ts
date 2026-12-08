import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KubernetesEventsDataSchema,
  type AkuityOrganizationV1KubernetesEventsData,
} from "./akuity-organization-v1-kubernetes-events-data.js";

export type AkuityOrganizationV1GetKubernetesEventsResponse = {
  events?: AkuityOrganizationV1KubernetesEventsData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesEventsResponseSchema: Schema<AkuityOrganizationV1GetKubernetesEventsResponse> =
  s.object<AkuityOrganizationV1GetKubernetesEventsResponse>(
    {
      events: s.optional(s.array(s.lazy(() => akuityOrganizationV1KubernetesEventsDataSchema))),
    },
    { additionalProperties: s.json() },
  );
