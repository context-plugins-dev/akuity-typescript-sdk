import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityOrganizationV1ListKubernetesNamespacesResponse = {
  namespaces?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityOrganizationV1ListKubernetesNamespacesResponseSchema: Schema<AkuityOrganizationV1ListKubernetesNamespacesResponse> =
  s.object<AkuityOrganizationV1ListKubernetesNamespacesResponse>(
    {
      namespaces: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
