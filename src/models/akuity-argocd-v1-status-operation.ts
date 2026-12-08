import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ClusterAddonStatusOperationSchema,
  type AkuityArgocdV1ClusterAddonStatusOperation,
} from "./akuity-argocd-v1-cluster-addon-status-operation.js";
import {
  akuityArgocdV1ClusterSelectorSchema,
  type AkuityArgocdV1ClusterSelector,
} from "./akuity-argocd-v1-cluster-selector.js";

export type AkuityArgocdV1StatusOperation = {
  clusterAddonStatusOperation?: AkuityArgocdV1ClusterAddonStatusOperation;
  clusterSelector?: AkuityArgocdV1ClusterSelector;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1StatusOperationSchema: Schema<AkuityArgocdV1StatusOperation> =
  s.object<AkuityArgocdV1StatusOperation>(
    {
      clusterAddonStatusOperation: s.optional(s.lazy(() => akuityArgocdV1ClusterAddonStatusOperationSchema)),
      clusterSelector: s.optional(s.lazy(() => akuityArgocdV1ClusterSelectorSchema)),
    },
    { additionalProperties: s.json() },
  );
