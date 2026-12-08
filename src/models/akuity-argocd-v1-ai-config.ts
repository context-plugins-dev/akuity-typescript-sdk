import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1IncidentsConfigSchema,
  type AkuityArgocdV1IncidentsConfig,
} from "./akuity-argocd-v1-incidents-config.js";
import { akuityArgocdV1RunbookSchema, type AkuityArgocdV1Runbook } from "./akuity-argocd-v1-runbook.js";

export type AkuityArgocdV1AiConfig = {
  argocdSlackChannels?: string[];
  argocdSlackService?: string;
  incidents?: AkuityArgocdV1IncidentsConfig;
  runbooks?: AkuityArgocdV1Runbook[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AiConfigSchema: Schema<AkuityArgocdV1AiConfig> = s.object<AkuityArgocdV1AiConfig>(
  {
    argocdSlackChannels: s.optional(s.array(s.string())),
    argocdSlackService: s.optional(s.string()),
    incidents: s.optional(s.lazy(() => akuityArgocdV1IncidentsConfigSchema)),
    runbooks: s.optional(s.array(s.lazy(() => akuityArgocdV1RunbookSchema))),
  },
  { additionalProperties: s.json() },
);
