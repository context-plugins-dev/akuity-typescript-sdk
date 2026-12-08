import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AppControllerAutoScalingConfigSchema,
  type AkuityArgocdV1AppControllerAutoScalingConfig,
} from "./akuity-argocd-v1-app-controller-auto-scaling-config.js";
import {
  akuityArgocdV1RepoServerAutoScalingConfigSchema,
  type AkuityArgocdV1RepoServerAutoScalingConfig,
} from "./akuity-argocd-v1-repo-server-auto-scaling-config.js";

export type AkuityArgocdV1AutoScalerConfig = {
  applicationController?: AkuityArgocdV1AppControllerAutoScalingConfig;
  repoServer?: AkuityArgocdV1RepoServerAutoScalingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AutoScalerConfigSchema: Schema<AkuityArgocdV1AutoScalerConfig> =
  s.object<AkuityArgocdV1AutoScalerConfig>(
    {
      applicationController: s.optional(s.lazy(() => akuityArgocdV1AppControllerAutoScalingConfigSchema)),
      repoServer: s.optional(s.lazy(() => akuityArgocdV1RepoServerAutoScalingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
