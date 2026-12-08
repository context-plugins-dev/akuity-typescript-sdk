import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KubernetesPodDetailSchema,
  type AkuityOrganizationV1KubernetesPodDetail,
} from "./akuity-organization-v1-kubernetes-pod-detail.js";

export type AkuityOrganizationV1GetKubernetesPodResponse = {
  pod?: AkuityOrganizationV1KubernetesPodDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesPodResponseSchema: Schema<AkuityOrganizationV1GetKubernetesPodResponse> =
  s.object<AkuityOrganizationV1GetKubernetesPodResponse>(
    {
      pod: s.optional(s.lazy(() => akuityOrganizationV1KubernetesPodDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
