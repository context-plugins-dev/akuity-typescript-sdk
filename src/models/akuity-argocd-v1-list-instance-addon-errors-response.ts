import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  akuityArgocdV1AddonErrorListSchema,
  type AkuityArgocdV1AddonErrorList,
} from "./akuity-argocd-v1-addon-error-list.js";

export type AkuityArgocdV1ListInstanceAddonErrorsResponse = {
  errors?: Record<string, AkuityArgocdV1AddonErrorList>;
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const akuityArgocdV1ListInstanceAddonErrorsResponseSchema: Schema<AkuityArgocdV1ListInstanceAddonErrorsResponse> =
  s.object<AkuityArgocdV1ListInstanceAddonErrorsResponse>(
    {
      errors: s.optional(
        s.record(
          s.string(),
          s.lazy(() => akuityArgocdV1AddonErrorListSchema),
        ),
      ),
      totalCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
