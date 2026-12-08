import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1ResourceCustomizationConfigSchema,
  type AkuityArgocdV1ResourceCustomizationConfig,
} from "./akuity-argocd-v1-resource-customization-config.js";

export type AkuityArgocdV1GetInstanceResourceCustomizationsResponse = {
  ignoreResourceUpdatesEnabled?: boolean;
  resourceCustomizations?: AkuityArgocdV1ResourceCustomizationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1GetInstanceResourceCustomizationsResponseSchema: Schema<AkuityArgocdV1GetInstanceResourceCustomizationsResponse> =
  s.object<AkuityArgocdV1GetInstanceResourceCustomizationsResponse>(
    {
      ignoreResourceUpdatesEnabled: s.optional(s.boolean()),
      resourceCustomizations: s.optional(
        s.array(s.lazy(() => akuityArgocdV1ResourceCustomizationConfigSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
