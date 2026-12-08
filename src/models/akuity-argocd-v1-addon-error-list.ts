import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonErrorSchema,
  type AkuityArgocdV1AddonError,
} from "./akuity-argocd-v1-addon-error.js";

export type AkuityArgocdV1AddonErrorList = {
  errors?: AkuityArgocdV1AddonError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1AddonErrorListSchema: Schema<AkuityArgocdV1AddonErrorList> =
  s.object<AkuityArgocdV1AddonErrorList>(
    {
      errors: s.optional(s.array(s.lazy(() => akuityArgocdV1AddonErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
