import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1FillValueUnitSchema,
  type AkuityOrganizationV1FillValueUnit,
} from "./akuity-organization-v1-fill-value-unit.js";
import {
  akuityOrganizationV1KubernetesNodeSchema,
  type AkuityOrganizationV1KubernetesNode,
} from "./akuity-organization-v1-kubernetes-node.js";

export type AkuityOrganizationV1ListKubernetesNodesResponse = {
  fillValueUnit?: AkuityOrganizationV1FillValueUnit;
  maxFillValue?: number;
  minFillValue?: number;
  nodes?: AkuityOrganizationV1KubernetesNode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesNodesResponseSchema: Schema<AkuityOrganizationV1ListKubernetesNodesResponse> =
  s.object<AkuityOrganizationV1ListKubernetesNodesResponse>(
    {
      fillValueUnit: s.optional(s.lazy(() => akuityOrganizationV1FillValueUnitSchema)),
      maxFillValue: s.optional(s.float64()),
      minFillValue: s.optional(s.float64()),
      nodes: s.optional(s.array(s.lazy(() => akuityOrganizationV1KubernetesNodeSchema))),
    },
    { additionalProperties: s.json() },
  );
