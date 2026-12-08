import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ConfigManagementPluginSchema,
  type AkuityArgocdV1ConfigManagementPlugin,
} from "./akuity-argocd-v1-config-management-plugin.js";

export type AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest = {
  id?: string;
  organizationId?: string;
  plugins?: AkuityArgocdV1ConfigManagementPlugin[];
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceConfigManagementPluginsRequestSchema: Schema<AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest> =
  s.object<AkuityArgocdV1UpdateInstanceConfigManagementPluginsRequest>(
    {
      id: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      plugins: s.optional(s.array(s.lazy(() => akuityArgocdV1ConfigManagementPluginSchema))),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
