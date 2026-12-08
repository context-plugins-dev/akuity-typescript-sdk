import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1TargetSelectorSchema,
  type AkuityArgocdV1TargetSelector,
} from "./akuity-argocd-v1-target-selector.js";

export type AkuityArgocdV1Runbook = {
  appliedTo?: AkuityArgocdV1TargetSelector;
  content?: string;
  name?: string;
  slackChannelNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1RunbookSchema: Schema<AkuityArgocdV1Runbook> = s.object<AkuityArgocdV1Runbook>(
  {
    appliedTo: s.optional(s.lazy(() => akuityArgocdV1TargetSelectorSchema)),
    content: s.optional(s.string()),
    name: s.optional(s.string()),
    slackChannelNames: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
