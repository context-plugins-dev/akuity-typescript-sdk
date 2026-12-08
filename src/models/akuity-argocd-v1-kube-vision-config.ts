import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AdditionalAttributeRuleSchema,
  type AkuityArgocdV1AdditionalAttributeRule,
} from "./akuity-argocd-v1-additional-attribute-rule.js";
import { akuityArgocdV1AiConfigSchema, type AkuityArgocdV1AiConfig } from "./akuity-argocd-v1-ai-config.js";
import {
  akuityArgocdV1CveScanConfigSchema,
  type AkuityArgocdV1CveScanConfig,
} from "./akuity-argocd-v1-cve-scan-config.js";

export type AkuityArgocdV1KubeVisionConfig = {
  additionalAttributes?: AkuityArgocdV1AdditionalAttributeRule[];
  aiConfig?: AkuityArgocdV1AiConfig;
  cveScanConfig?: AkuityArgocdV1CveScanConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1KubeVisionConfigSchema: Schema<AkuityArgocdV1KubeVisionConfig> =
  s.object<AkuityArgocdV1KubeVisionConfig>(
    {
      additionalAttributes: s.optional(s.array(s.lazy(() => akuityArgocdV1AdditionalAttributeRuleSchema))),
      aiConfig: s.optional(s.lazy(() => akuityArgocdV1AiConfigSchema)),
      cveScanConfig: s.optional(s.lazy(() => akuityArgocdV1CveScanConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
