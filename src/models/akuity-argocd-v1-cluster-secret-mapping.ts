import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ObjectSelectorSchema,
  type AkuityArgocdV1ObjectSelector,
} from "./akuity-argocd-v1-object-selector.js";

export type AkuityArgocdV1ClusterSecretMapping = {
  clusters?: AkuityArgocdV1ObjectSelector;
  secrets?: AkuityArgocdV1ObjectSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterSecretMappingSchema: Schema<AkuityArgocdV1ClusterSecretMapping> =
  s.object<AkuityArgocdV1ClusterSecretMapping>(
    {
      clusters: s.optional(s.lazy(() => akuityArgocdV1ObjectSelectorSchema)),
      secrets: s.optional(s.lazy(() => akuityArgocdV1ObjectSelectorSchema)),
    },
    { additionalProperties: s.json() },
  );
