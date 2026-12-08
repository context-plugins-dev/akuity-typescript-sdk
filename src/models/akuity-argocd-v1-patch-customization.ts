import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ClusterSelectorSchema,
  type AkuityArgocdV1ClusterSelector,
} from "./akuity-argocd-v1-cluster-selector.js";

export type AkuityArgocdV1PatchCustomization = {
  clusterSelector?: AkuityArgocdV1ClusterSelector;
  description?: string;
  patch?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PatchCustomizationSchema: Schema<AkuityArgocdV1PatchCustomization> =
  s.object<AkuityArgocdV1PatchCustomization>(
    {
      clusterSelector: s.optional(s.lazy(() => akuityArgocdV1ClusterSelectorSchema)),
      description: s.optional(s.string()),
      patch: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
