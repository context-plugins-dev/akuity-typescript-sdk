import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1ClusterKubernetesStatus = {
  apiResourceCount?: number;
  kubernetesVersion?: string;
  objectCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ClusterKubernetesStatusSchema: Schema<AkuityArgocdV1ClusterKubernetesStatus> =
  s.object<AkuityArgocdV1ClusterKubernetesStatus>(
    {
      apiResourceCount: s.optional(s.int()),
      kubernetesVersion: s.optional(s.string()),
      objectCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
