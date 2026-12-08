import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KubernetesNodeSchema,
  type AkuityOrganizationV1KubernetesNode,
} from "./akuity-organization-v1-kubernetes-node.js";

export type AkuityOrganizationV1GetKubernetesNodeResponse = {
  node?: AkuityOrganizationV1KubernetesNode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesNodeResponseSchema: Schema<AkuityOrganizationV1GetKubernetesNodeResponse> =
  s.object<AkuityOrganizationV1GetKubernetesNodeResponse>(
    {
      node: s.optional(s.lazy(() => akuityOrganizationV1KubernetesNodeSchema)),
    },
    { additionalProperties: s.json() },
  );
