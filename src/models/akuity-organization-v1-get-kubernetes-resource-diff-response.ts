import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1KubernetesResourceDiffItemSchema,
  type AkuityOrganizationV1KubernetesResourceDiffItem,
} from "./akuity-organization-v1-kubernetes-resource-diff-item.js";

export type AkuityOrganizationV1GetKubernetesResourceDiffResponse = {
  items?: AkuityOrganizationV1KubernetesResourceDiffItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesResourceDiffResponseSchema: Schema<AkuityOrganizationV1GetKubernetesResourceDiffResponse> =
  s.object<AkuityOrganizationV1GetKubernetesResourceDiffResponse>(
    {
      items: s.optional(s.array(s.lazy(() => akuityOrganizationV1KubernetesResourceDiffItemSchema))),
    },
    { additionalProperties: s.json() },
  );
