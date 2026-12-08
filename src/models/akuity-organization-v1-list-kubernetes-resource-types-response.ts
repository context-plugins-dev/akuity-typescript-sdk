import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesK8Sv1ResourceTypeSchema,
  type AkuityTypesK8SV1ResourceType,
} from "./akuity-types-k8-sv1-resource-type.js";

export type AkuityOrganizationV1ListKubernetesResourceTypesResponse = {
  instanceId?: string;
  resourceTypes?: AkuityTypesK8SV1ResourceType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesResourceTypesResponseSchema: Schema<AkuityOrganizationV1ListKubernetesResourceTypesResponse> =
  s.object<AkuityOrganizationV1ListKubernetesResourceTypesResponse>(
    {
      instanceId: s.optional(s.string()),
      resourceTypes: s.optional(s.array(s.lazy(() => akuityTypesK8Sv1ResourceTypeSchema))),
    },
    { additionalProperties: s.json() },
  );
