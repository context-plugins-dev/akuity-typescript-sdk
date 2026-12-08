import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1IncidentWebhookConfigSchema,
  type AkuityArgocdV1IncidentWebhookConfig,
} from "./akuity-argocd-v1-incident-webhook-config.js";
import {
  akuityArgocdV1IncidentsGroupingConfigSchema,
  type AkuityArgocdV1IncidentsGroupingConfig,
} from "./akuity-argocd-v1-incidents-grouping-config.js";
import {
  akuityArgocdV1TargetSelectorSchema,
  type AkuityArgocdV1TargetSelector,
} from "./akuity-argocd-v1-target-selector.js";

export type AkuityArgocdV1IncidentsConfig = {
  grouping?: AkuityArgocdV1IncidentsGroupingConfig;
  triggers?: AkuityArgocdV1TargetSelector[];
  webhooks?: AkuityArgocdV1IncidentWebhookConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1IncidentsConfigSchema: Schema<AkuityArgocdV1IncidentsConfig> =
  s.object<AkuityArgocdV1IncidentsConfig>(
    {
      grouping: s.optional(s.lazy(() => akuityArgocdV1IncidentsGroupingConfigSchema)),
      triggers: s.optional(s.array(s.lazy(() => akuityArgocdV1TargetSelectorSchema))),
      webhooks: s.optional(s.array(s.lazy(() => akuityArgocdV1IncidentWebhookConfigSchema))),
    },
    { additionalProperties: s.json() },
  );
