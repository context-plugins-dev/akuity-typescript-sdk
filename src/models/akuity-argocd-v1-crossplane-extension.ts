import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1CrossplaneExtensionResourceSchema,
  type AkuityArgocdV1CrossplaneExtensionResource,
} from "./akuity-argocd-v1-crossplane-extension-resource.js";

export type AkuityArgocdV1CrossplaneExtension = {
  resources?: AkuityArgocdV1CrossplaneExtensionResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1CrossplaneExtensionSchema: Schema<AkuityArgocdV1CrossplaneExtension> =
  s.object<AkuityArgocdV1CrossplaneExtension>(
    {
      resources: s.optional(s.array(s.lazy(() => akuityArgocdV1CrossplaneExtensionResourceSchema))),
    },
    { additionalProperties: s.json() },
  );
