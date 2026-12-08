import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ResourcesSchema, type AkuityArgocdV1Resources } from "./akuity-argocd-v1-resources.js";

export type AkuityArgocdV1RepoServerAutoScalingConfig = {
  replicaMaximum?: number;
  replicaMinimum?: number;
  resourceMaximum?: AkuityArgocdV1Resources;
  resourceMinimum?: AkuityArgocdV1Resources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RepoServerAutoScalingConfigSchema: Schema<AkuityArgocdV1RepoServerAutoScalingConfig> =
  s.object<AkuityArgocdV1RepoServerAutoScalingConfig>(
    {
      replicaMaximum: s.optional(s.int()),
      replicaMinimum: s.optional(s.int()),
      resourceMaximum: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
      resourceMinimum: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
    },
    { additionalProperties: s.json() },
  );
