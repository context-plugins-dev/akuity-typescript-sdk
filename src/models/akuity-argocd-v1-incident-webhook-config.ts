import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AkuityArgocdV1IncidentWebhookConfig = {
  argocdApplicationNamePath?: string;
  argocdApplicationNamespacePath?: string;
  clusterPath?: string;
  descriptionPath?: string;
  k8SNamespacePath?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1IncidentWebhookConfigSchema: Schema<AkuityArgocdV1IncidentWebhookConfig> =
  s.object<AkuityArgocdV1IncidentWebhookConfig>(
    {
      argocdApplicationNamePath: s.optional(s.string()),
      argocdApplicationNamespacePath: s.optional(s.string()),
      clusterPath: s.optional(s.string()),
      descriptionPath: s.optional(s.string()),
      k8SNamespacePath: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        k8SNamespacePath: "k8sNamespacePath",
      },
    },
    { additionalProperties: s.json() },
  );
