import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1PluginSpecSchema,
  type AkuityArgocdV1PluginSpec,
} from "./akuity-argocd-v1-plugin-spec.js";

export type AkuityArgocdV1ConfigManagementPlugin = {
  enabled?: boolean;
  image?: string;
  name?: string;
  spec?: AkuityArgocdV1PluginSpec;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ConfigManagementPluginSchema: Schema<AkuityArgocdV1ConfigManagementPlugin> =
  s.object<AkuityArgocdV1ConfigManagementPlugin>(
    {
      enabled: s.optional(s.boolean()),
      image: s.optional(s.string()),
      name: s.optional(s.string()),
      spec: s.optional(s.lazy(() => akuityArgocdV1PluginSpecSchema)),
    },
    { additionalProperties: s.json() },
  );
