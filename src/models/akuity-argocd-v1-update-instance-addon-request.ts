import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1AddonSchema, type AkuityArgocdV1Addon } from "./akuity-argocd-v1-addon.js";

export type AkuityArgocdV1UpdateInstanceAddonRequest = {
  addon?: AkuityArgocdV1Addon;
  id?: string;
  instanceId?: string;
  organizationId?: string;
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceAddonRequestSchema: Schema<AkuityArgocdV1UpdateInstanceAddonRequest> =
  s.object<AkuityArgocdV1UpdateInstanceAddonRequest>(
    {
      addon: s.optional(s.lazy(() => akuityArgocdV1AddonSchema)),
      id: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      organizationId: s.optional(s.string()),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
