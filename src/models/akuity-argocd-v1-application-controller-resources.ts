import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { akuityArgocdV1ResourcesSchema, type AkuityArgocdV1Resources } from "./akuity-argocd-v1-resources.js";

export type AkuityArgocdV1ApplicationControllerResources = {
  limits?: AkuityArgocdV1Resources;
  requests?: AkuityArgocdV1Resources;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ApplicationControllerResourcesSchema: Schema<AkuityArgocdV1ApplicationControllerResources> =
  s.object<AkuityArgocdV1ApplicationControllerResources>(
    {
      limits: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
      requests: s.optional(s.lazy(() => akuityArgocdV1ResourcesSchema)),
    },
    { additionalProperties: s.json() },
  );
