import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ResourcesSchema, type AkuityArgocdV1Resources } from "./akuity-argocd-v1-resources.js";

export type AkuityArgocdV1AppControllerAutoScalingConfig = {
  resourceMaximum?: AkuityArgocdV1Resources;
  resourceMinimum?: AkuityArgocdV1Resources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AppControllerAutoScalingConfigSchema: Schema<AkuityArgocdV1AppControllerAutoScalingConfig> =
  s.object<AkuityArgocdV1AppControllerAutoScalingConfig>(
    {
      resourceMaximum: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
      resourceMinimum: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
    },
    { additionalProperties: s.json() },
  );
