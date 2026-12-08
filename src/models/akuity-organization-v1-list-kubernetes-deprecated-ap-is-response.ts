import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityTypesK8Sv1DeprecatedInfoSchema,
  type AkuityTypesK8SV1DeprecatedInfo,
} from "./akuity-types-k8-sv1-deprecated-info.js";

export type AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse = {
  apis?: AkuityTypesK8SV1DeprecatedInfo[];
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesDeprecatedApIsResponseSchema: Schema<AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse> =
  s.object<AkuityOrganizationV1ListKubernetesDeprecatedApIsResponse>(
    {
      apis: s.optional(s.array(s.lazy(() => akuityTypesK8Sv1DeprecatedInfoSchema))),
      totalCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
