import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1FillValueUnitSchema,
  type AkuityOrganizationV1FillValueUnit,
} from "./akuity-organization-v1-fill-value-unit.js";
import {
  akuityOrganizationV1NamespaceDetailSchema,
  type AkuityOrganizationV1NamespaceDetail,
} from "./akuity-organization-v1-namespace-detail.js";

export type AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse = {
  fillValueUnit?: AkuityOrganizationV1FillValueUnit;
  maxFillValue?: number;
  minFillValue?: number;
  namespacesDetails?: AkuityOrganizationV1NamespaceDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesNamespacesDetailsResponseSchema: Schema<AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse> =
  s.object<AkuityOrganizationV1ListKubernetesNamespacesDetailsResponse>(
    {
      fillValueUnit: s.optional(s.lazy(() => akuityOrganizationV1FillValueUnitSchema)),
      maxFillValue: s.optional(s.float64()),
      minFillValue: s.optional(s.float64()),
      namespacesDetails: s.optional(s.array(s.lazy(() => akuityOrganizationV1NamespaceDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
