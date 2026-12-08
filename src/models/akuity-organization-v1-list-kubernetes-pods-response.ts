import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1FillValueUnitSchema,
  type AkuityOrganizationV1FillValueUnit,
} from "./akuity-organization-v1-fill-value-unit.js";
import {
  akuityOrganizationV1KubernetesPodSchema,
  type AkuityOrganizationV1KubernetesPod,
} from "./akuity-organization-v1-kubernetes-pod.js";

export type AkuityOrganizationV1ListKubernetesPodsResponse = {
  fillValueUnit?: AkuityOrganizationV1FillValueUnit;
  maxFillValue?: number;
  minFillValue?: number;
  pods?: AkuityOrganizationV1KubernetesPod[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesPodsResponseSchema: Schema<AkuityOrganizationV1ListKubernetesPodsResponse> =
  s.object<AkuityOrganizationV1ListKubernetesPodsResponse>(
    {
      fillValueUnit: s.optional(s.lazy(() => akuityOrganizationV1FillValueUnitSchema)),
      maxFillValue: s.optional(s.float64()),
      minFillValue: s.optional(s.float64()),
      pods: s.optional(s.array(s.lazy(() => akuityOrganizationV1KubernetesPodSchema))),
    },
    { additionalProperties: s.json() },
  );
