import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ContainerSchema,
  type AkuityOrganizationV1Container,
} from "./akuity-organization-v1-container.js";

export type AkuityOrganizationV1ListKubernetesContainersResponse = {
  containers?: AkuityOrganizationV1Container[];
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesContainersResponseSchema: Schema<AkuityOrganizationV1ListKubernetesContainersResponse> =
  s.object<AkuityOrganizationV1ListKubernetesContainersResponse>(
    {
      containers: s.optional(s.array(s.lazy(() => akuityOrganizationV1ContainerSchema))),
      count: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
