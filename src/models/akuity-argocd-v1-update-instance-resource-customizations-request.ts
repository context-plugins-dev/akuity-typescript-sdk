import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ResourceCustomizationConfigSchema,
  type AkuityArgocdV1ResourceCustomizationConfig,
} from "./akuity-argocd-v1-resource-customization-config.js";

export type AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest = {
  id?: string;
  ignoreResourceUpdatesEnabled?: boolean;
  organizationId?: string;
  resources?: AkuityArgocdV1ResourceCustomizationConfig[];
  workspaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1UpdateInstanceResourceCustomizationsRequestSchema: Schema<AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest> =
  s.object<AkuityArgocdV1UpdateInstanceResourceCustomizationsRequest>(
    {
      id: s.optional(s.string()),
      ignoreResourceUpdatesEnabled: s.optional(s.boolean()),
      organizationId: s.optional(s.string()),
      resources: s.optional(s.array(s.lazy(() => akuityArgocdV1ResourceCustomizationConfigSchema))),
      workspaceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
