import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityOrganizationV1ContainerSchema,
  type AkuityOrganizationV1Container,
} from "./akuity-organization-v1-container.js";

export type AkuityOrganizationV1GetKubernetesContainerResponse = {
  container?: AkuityOrganizationV1Container;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1GetKubernetesContainerResponseSchema: Schema<AkuityOrganizationV1GetKubernetesContainerResponse> =
  s.object<AkuityOrganizationV1GetKubernetesContainerResponse>(
    {
      container: s.optional(s.lazy(() => akuityOrganizationV1ContainerSchema)),
    },
    { additionalProperties: s.json() },
  );
