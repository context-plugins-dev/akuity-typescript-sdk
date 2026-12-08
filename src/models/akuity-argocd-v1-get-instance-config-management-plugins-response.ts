import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ConfigManagementPluginSchema,
  type AkuityArgocdV1ConfigManagementPlugin,
} from "./akuity-argocd-v1-config-management-plugin.js";

export type AkuityArgocdV1GetInstanceConfigManagementPluginsResponse = {
  plugins?: AkuityArgocdV1ConfigManagementPlugin[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceConfigManagementPluginsResponseSchema: Schema<AkuityArgocdV1GetInstanceConfigManagementPluginsResponse> =
  s.object<AkuityArgocdV1GetInstanceConfigManagementPluginsResponse>(
    {
      plugins: s.optional(s.array(s.lazy(() => akuityArgocdV1ConfigManagementPluginSchema))),
    },
    { additionalProperties: s.json() },
  );
