import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1NamespaceDetailSchema,
  type AkuityOrganizationV1NamespaceDetail,
} from "./akuity-organization-v1-namespace-detail.js";

export type AkuityOrganizationV1GetKubernetesNamespaceDetailResponse = {
  namespaceDetail?: AkuityOrganizationV1NamespaceDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesNamespaceDetailResponseSchema: Schema<AkuityOrganizationV1GetKubernetesNamespaceDetailResponse> =
  s.object<AkuityOrganizationV1GetKubernetesNamespaceDetailResponse>(
    {
      namespaceDetail: s.optional(s.lazy(() => akuityOrganizationV1NamespaceDetailSchema)),
    },
    { additionalProperties: s.json() },
  );
