import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1CommandSchema, type AkuityArgocdV1Command } from "./akuity-argocd-v1-command.js";
import { akuityArgocdV1DiscoverSchema, type AkuityArgocdV1Discover } from "./akuity-argocd-v1-discover.js";
import {
  akuityArgocdV1ParametersSchema,
  type AkuityArgocdV1Parameters,
} from "./akuity-argocd-v1-parameters.js";

export type AkuityArgocdV1PluginSpec = {
  discover?: AkuityArgocdV1Discover;
  generate?: AkuityArgocdV1Command;
  init?: AkuityArgocdV1Command;
  parameters?: AkuityArgocdV1Parameters;
  preserveFileMode?: boolean;
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1PluginSpecSchema: Schema<AkuityArgocdV1PluginSpec> =
  s.object<AkuityArgocdV1PluginSpec>(
    {
      discover: s.optional(s.lazy(() => akuityArgocdV1DiscoverSchema)),
      generate: s.optional(s.lazy(() => akuityArgocdV1CommandSchema)),
      init: s.optional(s.lazy(() => akuityArgocdV1CommandSchema)),
      parameters: s.optional(s.lazy(() => akuityArgocdV1ParametersSchema)),
      preserveFileMode: s.optional(s.boolean()),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
